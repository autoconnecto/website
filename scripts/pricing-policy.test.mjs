import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import Module from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { applyPublicPlanPolicy } from './public-plan-policy.mjs';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  return originalResolve.call(this, request.startsWith('@/') ? path.resolve('src', request.slice(2)) : request, ...args);
};
for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => {
    const source = fs.readFileSync(filename, 'utf8');
    const result = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    });
    module._compile(result.outputText, filename);
  };
}
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { PlanCard, ComparisonTable } = require('../src/app/components/PricingExplorer.tsx');
const { buildPricingJsonLd } = require('../src/lib/pricingJsonLd.ts');
const plans = JSON.parse(fs.readFileSync('public/plans.json', 'utf8'));
const free = { ...plans.find((p) => p.plan_id === 'free'), telemetry_per_day: 175320 };
const lite = { ...plans.find((p) => p.plan_id === 'lite'), insight_price_inr_month: 999, insight_price_usd_month: 13 };
const business = {
  ...plans.find((p) => p.plan_id === 'business_onprem'),
  is_quote_only: false, price_monthly_inr: 33999, price_yearly_inr: 339990,
  price_monthly_usd: 449, price_yearly_usd: 4490, price_onetime_inr: 100, price_onetime_usd: 2,
};

test('public policy removes stale paid prices and Lite Insight prices', () => {
  const [cleanLite, cleanBusiness, cleanFree] = applyPublicPlanPolicy([lite, business, free]);
  assert.equal(cleanFree.telemetry_per_day, 172800);
  assert.equal(cleanLite.insight_price_inr_month, null);
  assert.equal(cleanLite.insight_price_usd_month, null);
  assert.equal(cleanBusiness.is_quote_only, true);
  for (const key of ['price_monthly_inr', 'price_yearly_inr', 'price_onetime_inr', 'price_monthly_usd', 'price_yearly_usd', 'price_onetime_usd']) {
    assert.equal(cleanBusiness[key], null);
  }
});

test('fallback fetch and text generator apply policy to stale data', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'website-pricing-test-'));
  try {
    fs.mkdirSync(path.join(tmp, 'public'));
    fs.writeFileSync(path.join(tmp, 'public', 'plans.json'), JSON.stringify([lite, business, free]));
    const fetch = spawnSync(process.execPath, [path.resolve('scripts/fetch-public-plans.mjs')], {
      cwd: tmp, encoding: 'utf8', env: { ...process.env, NEXT_PUBLIC_API_URL: 'http://127.0.0.1:1' },
    });
    assert.equal(fetch.status, 0, fetch.stderr);
    const saved = JSON.parse(fs.readFileSync(path.join(tmp, 'public', 'plans.json'), 'utf8'));
    assert.equal(saved[1].price_monthly_inr, null);
    assert.equal(saved[1].is_quote_only, true);
    assert.equal(saved[0].insight_price_inr_month, null);
    assert.equal(saved[2].telemetry_per_day, 172800);
    const sync = spawnSync(process.execPath, [path.resolve('scripts/sync-llms-pricing.mjs')], { cwd: tmp, encoding: 'utf8' });
    assert.equal(sync.status, 0, sync.stderr);
    const text = fs.readFileSync(path.join(tmp, 'public', 'llms.txt'), 'utf8');
    assert.match(text, /\| Business On-Prem \| onprem \| Quote \| Quote \|/);
    assert.match(text, /\| Lite \| hosted \|[^\n]*\| Not available \|/);
    assert.match(text, /daily limit of 172,800 data points/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('cards and comparison use unavailable and quote in both currencies and periods', () => {
  for (const currency of ['INR', 'USD']) {
    for (const period of ['monthly', 'yearly']) {
      const card = (plan, kind) => renderToStaticMarkup(React.createElement(PlanCard, { plan, kind, currency, period }));
      const liteCard = card(lite, 'hosted');
      assert.match(liteCard, /Not available/);
      assert.doesNotMatch(liteCard, /In the quote/);
      const businessCard = card(business, 'onprem');
      assert.match(businessCard, />Quote</);
      assert.match(businessCard, /href="\/#contact"/);
      assert.doesNotMatch(businessCard, /Buy licence|33999|33,999|449/);
    }
    const table = renderToStaticMarkup(React.createElement(ComparisonTable, { plans: [lite, business], kind: 'onprem', currency }));
    assert.match(table, /Not available/);
    assert.match(table, />Quote<\/td><td[^>]*>Quote</);
    assert.doesNotMatch(table, /33,999|3,39,990|449/);
  }
});

test('structured pricing does not publish a stale Business On-Prem price', () => {
  const data = buildPricingJsonLd([business], 'https://www.autoconnecto.in');
  assert.equal(data.offers.offers[0].price, undefined);
});
