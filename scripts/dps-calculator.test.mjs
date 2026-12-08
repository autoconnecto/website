/**
 * Node built-in test — no vitest dep.
 * Run: node --test scripts/dps-calculator.test.mjs
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";

/** Mirror of src/lib/dpsCalculator.ts + sustainedDps (keep in sync). */
function sustainedDps(devices, keysPerSend, intervalSec) {
  if (
    !Number.isFinite(devices) ||
    !Number.isFinite(keysPerSend) ||
    !Number.isFinite(intervalSec) ||
    devices < 0 ||
    keysPerSend < 0 ||
    intervalSec <= 0
  ) {
    return null;
  }
  return (devices * keysPerSend) / intervalSec;
}

function classifyPlanFit(need, keysPerSend, plan) {
  const dps = Number(plan.dps_included);
  if (!Number.isFinite(dps) || dps <= 0) return "over";
  const burst = plan.dps_burst;
  if (
    burst != null &&
    Number.isFinite(Number(burst)) &&
    Number(burst) > 0 &&
    keysPerSend > Number(burst)
  ) {
    return "burst";
  }
  if (need > dps) return "over";
  return "fits";
}

const HOSTED = {
  free: { dps_included: 2, dps_burst: 100 },
  lite: { dps_included: 4, dps_burst: 500 },
  maker: { dps_included: 8, dps_burst: 1000 },
  startup: { dps_included: 40, dps_burst: 2000 },
};

describe("DP/s calculator acceptance (Helper retest)", () => {
  it("25×2÷30 → 1.67 DP/s: Free Fits (not Tight)", () => {
    const need = sustainedDps(25, 2, 30);
    assert.ok(need != null);
    assert.ok(Math.abs(need - 25 / 15) < 1e-9); // 1.666…
    assert.equal(classifyPlanFit(need, 2, HOSTED.free), "fits");
    assert.equal(classifyPlanFit(need, 2, HOSTED.lite), "fits");
    assert.equal(classifyPlanFit(need, 2, HOSTED.maker), "fits");
  });

  it("25×2÷10 → 5 DP/s: Over Free + Lite; Fits Maker", () => {
    const need = sustainedDps(25, 2, 10);
    assert.equal(need, 5);
    assert.equal(classifyPlanFit(need, 2, HOSTED.free), "over");
    assert.equal(classifyPlanFit(need, 2, HOSTED.lite), "over");
    assert.equal(classifyPlanFit(need, 2, HOSTED.maker), "fits");
    assert.equal(classifyPlanFit(need, 2, HOSTED.startup), "fits");
  });

  it("one POST over burst is burst even if sustained Fits", () => {
    const need = sustainedDps(1, 150, 60); // 2.5 DP/s
    assert.equal(classifyPlanFit(need, 150, HOSTED.free), "burst");
  });
});
