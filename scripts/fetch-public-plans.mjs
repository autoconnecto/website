/**
 * Fetches public plans at build time so the static site does not need
 * cross-origin browser calls to api.autoconnecto.in (CORS).
 */
import fs from "node:fs";
import path from "node:path";
import { applyPublicPlanPolicy } from "./public-plan-policy.mjs";

const apiBase = (
  process.env.NEXT_PUBLIC_API_URL || "https://api.autoconnecto.in"
)
  .trim()
  .replace(/\/+$/, "");
const url = `${apiBase}/api/plans`;
const outFile = path.resolve(process.cwd(), "public", "plans.json");

async function main() {
  console.log(`[fetch-public-plans] GET ${url}`);
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`Plans API returned ${res.status}`);
  }
  const data = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("Plans API did not return an array");
  }
  // Ensure USD list fields exist even if API is still INR-only (fallback map).
  const usdFallback = {
    free: { m: 0, y: null, o: null, i: null },
    lite: { m: 13, y: 130, o: null, i: null },
    maker: { m: 49, y: 490, o: null, i: 13 },
    startup: { m: 129, y: 1290, o: null, i: 39 },
    sme: { m: 359, y: 3590, o: null, i: 79 },
    business: { m: 659, y: 6590, o: null, i: 139 },
    enterprise: { m: null, y: null, o: null, i: null },
    startup_onprem: { m: 89, y: 890, o: null, i: 39 },
    sme_onprem: { m: 269, y: 2690, o: null, i: 79 },
    business_onprem: { m: 449, y: 4490, o: null, i: 139 },
    scale_onprem: { m: 1299, y: null, o: null, i: 309 },
    enterprise_onprem: { m: null, y: null, o: null, i: null },
    forever: { m: null, y: null, o: 4599, i: null },
  };
  for (const row of data) {
    const id = String(row.plan_id || "").toLowerCase();
    const fb = usdFallback[id];
    if (!fb) continue;
    if (row.price_monthly_usd == null) row.price_monthly_usd = fb.m;
    if (row.price_yearly_usd == null) row.price_yearly_usd = fb.y;
    if (row.price_onetime_usd == null) row.price_onetime_usd = fb.o;
    if (row.insight_price_usd_month == null) row.insight_price_usd_month = fb.i;
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(applyPublicPlanPolicy(data), null, 2), "utf8");
  console.log(`[fetch-public-plans] wrote ${data.length} plans → public/plans.json`);
}

main().catch((err) => {
  const allowStale =
    process.env.PLANS_FETCH_ALLOW_STALE === "1" ||
    process.env.PLANS_FETCH_ALLOW_STALE === "true";
  if (allowStale && fs.existsSync(outFile)) {
    console.warn(
      `[fetch-public-plans] API failed (${err.message}); PLANS_FETCH_ALLOW_STALE — refreshing policy on existing public/plans.json only`
    );
    const plans = JSON.parse(fs.readFileSync(outFile, "utf8"));
    if (!Array.isArray(plans)) throw new Error("Existing plans.json is not an array");
    fs.writeFileSync(outFile, JSON.stringify(applyPublicPlanPolicy(plans), null, 2), "utf8");
    process.exit(0);
  }
  console.error(`[fetch-public-plans] ${err.message}`);
  console.error(
    "[fetch-public-plans] Refusing stale plans.json. Set PLANS_FETCH_ALLOW_STALE=1 only for offline dev."
  );
  process.exit(1);
});
