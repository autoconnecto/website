/**
 * Node built-in test — run: node --test scripts/hosted-plan-scale.test.mjs
 * Mirrors website/src/lib/plans.ts catalogue anchors used by ScaleSection.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

describe("hosted plan device scale copy", () => {
  it("plans.ts exports Free 25 and Enterprise 5,000+ anchors", () => {
    const src = readFileSync(join(root, "src/lib/plans.ts"), "utf8");
    assert.match(src, /HOSTED_FREE_DEVICE_CAP\s*=\s*25/);
    assert.match(src, /HOSTED_ENTERPRISE_DEVICE_LABEL\s*=\s*"5,000\+"/);
    assert.match(src, /hostedPlanDeviceScaleLabel/);
  });

  it("ScaleSection uses hostedPlanDeviceScaleLabel (not Free 2 / Enterprise 500)", () => {
    const src = readFileSync(
      join(root, "src/app/components/ScaleSection.tsx"),
      "utf8"
    );
    assert.match(src, /hostedPlanDeviceScaleLabel/);
    assert.equal(/Free \(2 devices\)/.test(src), false);
    assert.equal(/Enterprise \(500\)/.test(src), false);
  });

  it("APK download URL is tag-pinned", () => {
    const src = readFileSync(join(root, "src/config/links.ts"), "utf8");
    assert.match(
      src,
      /releases\/download\/v\$\{MOBILE_APP_VERSION\}\/autoconnecto-mobile-v\$\{MOBILE_APP_VERSION\}\.apk/
    );
    assert.equal(
      /latest\/download\/autoconnecto-mobile-v\$\{MOBILE_APP_VERSION\}/.test(src),
      false
    );
  });

  it("licence portal shows public catalogue when signed out", () => {
    const src = readFileSync(join(root, "src/app/licences/page.tsx"), "utf8");
    assert.match(src, /On-prem catalogue/);
    assert.match(src, /Latest package/);
    assert.match(src, /catalogStatus/);
    assert.match(src, /Loading catalogue/);
    // Catalogue section must render before the !session auth gate.
    const catalogIdx = src.indexOf("On-prem catalogue");
    const sessionGate = src.indexOf("{!session ? (");
    assert.ok(catalogIdx > 0 && sessionGate > catalogIdx);
  });
});
