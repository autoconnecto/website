/**
 * Regenerates the pricing section in public/llms.txt from public/plans.json
 * (which is filled by fetch-public-plans.mjs from the API).
 */
import fs from "node:fs";
import path from "node:path";
import { applyPublicPlanPolicy } from "./public-plan-policy.mjs";

const root = process.cwd();
const plansFile = path.resolve(root, "public", "plans.json");
const llmsFile = path.resolve(root, "public", "llms.txt");
const pricingHeading = "## Pricing (INR) — Autoconnecto IoT platform";

function formatInr(value) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  return String(Number(value));
}

function formatRetention(days, kind) {
  if (kind === "onprem" && (days == null || days === "")) return "Your storage";
  if (days == null) return "—";
  return `${days} days`;
}

function formatYesNo(flag) {
  return flag ? "Yes" : "No";
}

function planKind(plan) {
  const kind = String(plan.plan_kind || "").toLowerCase();
  if (kind === "onprem") return "onprem";
  const id = String(plan.plan_id || "").toLowerCase();
  if (id.includes("onprem") || id === "forever") return "onprem";
  return "hosted";
}

function buildPricingSection(plans) {
  const sorted = [...plans].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
  );

  const hosted = sorted.filter((p) => planKind(p) === "hosted");
  const ladder = hosted
    .map((p) => {
      const name = p.display_name || p.plan_id;
      const dps = p.dps_included != null ? `${p.dps_included} DP/s` : "";
      const price =
        p.price_monthly_inr != null && Number(p.price_monthly_inr) > 0
          ? `₹${Number(p.price_monthly_inr)}/mo`
          : Number(p.price_monthly_inr) === 0
            ? "₹0"
            : "quote";
      return `${name} ${price}${dps ? ` (${dps})` : ""}`.trim();
    })
    .join(" → ");
  const updated = new Date().toISOString().slice(0, 10);

  const header = [
    pricingHeading,
    "",
    `Updated: ${updated} (Asia/Calcutta ship calendar; table from live API).`,
    `Hosted ladder: ${ladder}.`,
    "All prices in Indian Rupees, excluding GST. Hosted or on your servers. Eligible plans are billed monthly or yearly; Business On-Prem is quote-only. See https://www.autoconnecto.in/plans.json for machine-readable data.",
    "Limits are sustained DP/s (1-hour rolling average) and device count — not a monthly DP bucket. Short bursts OK; all-day over-rate is throttled (never auto-billed). Hosted Maker–Business can add +2 DP/s packs (₹349/mo each, up to 400 DP/s total).",
    "Free also has a daily limit of 172,800 data points.",
    "Steady monthly volume (translation only): DP/s × 2,592,000 seconds (30-day month) if you send flat 24/7. Example: Lite 4 DP/s ≈ 10.4M DP/mo; Maker 8 DP/s ≈ 20.7M DP/mo. That figure is not the quota.",
    "Insight analytics is an optional paid add-on on Maker and above — never included free. Free and Lite have no Insight.",
    "",
    "> This table is generated at build time from https://api.autoconnecto.in/api/plans.",
    "",
    "| Plan | Kind | Monthly INR | Yearly INR | One-time INR | DP/s | Devices | Retention | White-label | Insight / mo |",
    "|------|------|-------------|------------|--------------|------|---------|-----------|-------------|--------------|",
  ];

  const rows = sorted.map((plan) => {
    const name = plan.display_name || plan.plan_id || "Plan";
    const kind = planKind(plan);
    const businessQuote = String(plan.plan_id || "").toLowerCase() === "business_onprem";
    const noInsight = ["free", "lite"].includes(String(plan.plan_id || "").toLowerCase());
    const monthly = businessQuote ? "Quote" : formatInr(plan.price_monthly_inr);
    const yearly = businessQuote ? "Quote" : formatInr(plan.price_yearly_inr);
    const insight = noInsight ? "Not available" : formatInr(plan.insight_price_inr_month);
    return `| ${name} | ${kind} | ${monthly} | ${yearly} | ${formatInr(plan.price_onetime_inr)} | ${formatInr(plan.dps_included)} | ${formatInr(plan.max_devices)} | ${formatRetention(plan.retention_days, kind)} | ${formatYesNo(plan.whitelabel_enabled)} | ${insight} |`;
  });

  const summaries = sorted
    .map((plan) => {
      const name = plan.display_name || plan.plan_id;
      const desc = (plan.description || "").trim();
      return desc ? `${name}: ${desc.replace(/\.$/, "")}.` : null;
    })
    .filter(Boolean);

  return [...header, ...rows, "", summaries.join(" "), ""].join("\n");
}

function main() {
  if (!fs.existsSync(plansFile)) {
    console.error("[sync-llms-pricing] missing public/plans.json — run fetch-public-plans first");
    process.exit(1);
  }

  const plans = JSON.parse(fs.readFileSync(plansFile, "utf8"));
  if (!Array.isArray(plans) || plans.length === 0) {
    console.error("[sync-llms-pricing] public/plans.json is empty or invalid");
    process.exit(1);
  }

  const pricingBlock = buildPricingSection(applyPublicPlanPolicy(plans));

  let llms = fs.existsSync(llmsFile)
    ? fs.readFileSync(llmsFile, "utf8")
    : "";

  const markerIndex = llms.indexOf(pricingHeading);
  if (markerIndex === -1) {
    if (llms.length > 0 && !llms.endsWith("\n")) llms += "\n";
    llms += `\n${pricingBlock}`;
  } else {
    llms = llms.slice(0, markerIndex) + pricingBlock;
  }

  fs.writeFileSync(llmsFile, llms.replace(/\s*$/, "\n"), "utf8");
  console.log(
    `[sync-llms-pricing] updated pricing table (${plans.length} plans) → public/llms.txt`
  );
}

main();
