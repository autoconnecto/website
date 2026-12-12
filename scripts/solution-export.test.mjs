import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('solution slugs still export their matching pages and metadata', () => {
  for (const [slug, title] of [
    ['energy-fleet', 'EnergyFleet'],
    ['climate-fleet', 'ClimateFleet'],
    ['humidity-temperature', 'Indoor Humidity'],
  ]) {
    const html = readFileSync(`out/solutions/${slug}/index.html`, 'utf8');
    assert.ok(html.includes(title), `${slug} includes its title`);
    assert.ok(html.includes(`/solutions/${slug}`), `${slug} includes its canonical path`);
  }
});
