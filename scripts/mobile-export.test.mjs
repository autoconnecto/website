import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('static mobile hub and homepage use the current Android release', () => {
  const links = readFileSync('src/config/links.ts', 'utf8');
  const version = links.match(/MOBILE_APP_VERSION = "([^"]+)"/)?.[1];
  assert.ok(version, 'mobile release version is configured');

  const mobile = readFileSync('out/mobile/index.html', 'utf8');
  assert.ok(mobile.includes(`autoconnecto-mobile-v${version}.apk`));
  assert.ok(mobile.includes('TestFlight'));
  assert.ok(mobile.includes('mailto:support@autoconnecto.in?subject=TestFlight%20access'));

  const home = readFileSync('out/index.html', 'utf8');
  assert.ok(home.includes(`Download Android app v${version}`));
  assert.ok(readFileSync('out/sitemap.xml', 'utf8').includes('/mobile/'));
});
