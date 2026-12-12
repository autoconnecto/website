import type { PublicPlan } from "@/types/plan";
import { APP_SIGNUP_URL, LICENCES_PORTAL_URL } from "@/config/links";
import {
  type BillingCurrency,
  USD_PLAN_FALLBACK,
} from "@/lib/usdPrices";

export type BillingPeriod = "monthly" | "yearly";
export type DeploymentKind = "hosted" | "onprem";
export type { BillingCurrency };

export function normalizePlanId(planId: string): string {
  return String(planId || "free").trim().toLowerCase();
}

/** Null-safe number: `Number(null)` is 0 in JS — never treat API null as ₹0. */
export function toNullableNumber(
  value: number | string | null | undefined
): number | null {
  if (value == null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function isFreePlan(plan: PublicPlan): boolean {
  return normalizePlanId(plan.plan_id) === "free";
}

export function isQuoteOnly(plan: PublicPlan): boolean {
  if (plan.is_quote_only === true) return true;
  const id = normalizePlanId(plan.plan_id);
  return id === "enterprise" || id === "enterprise_onprem" || id === "forever" || id === "business_onprem";
}

export function insightUnavailable(plan: PublicPlan): boolean {
  return ["free", "lite"].includes(normalizePlanId(plan.plan_id));
}

export function isPaidPlan(plan: PublicPlan): boolean {
  if (isFreePlan(plan)) return false;
  if (isQuoteOnly(plan)) return true;
  const monthly = toNullableNumber(plan.price_monthly_inr);
  const yearly = toNullableNumber(plan.price_yearly_inr);
  const onetime = toNullableNumber(plan.price_onetime_inr);
  return (
    (monthly != null && monthly > 0) ||
    (yearly != null && yearly > 0) ||
    (onetime != null && onetime > 0)
  );
}

export function planDisplayName(plan: PublicPlan): string {
  return plan.display_name?.trim() || plan.plan_id;
}

export function fmtLimit(value: number | null | undefined): string {
  if (value == null) return "—";
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("en-IN");
}

export function formatInr(amount: number | null | undefined): string {
  const n = toNullableNumber(amount);
  if (n == null) return "—";
  return `₹${n.toLocaleString("en-IN")}`;
}

export function formatUsd(amount: number | null | undefined): string {
  const n = toNullableNumber(amount);
  if (n == null) return "—";
  return `$${n.toLocaleString("en-US")}`;
}

export function formatMoney(
  amount: number | null | undefined,
  currency: BillingCurrency
): string {
  return currency === "USD" ? formatUsd(amount) : formatInr(amount);
}

function usdFallback(planId: string) {
  return USD_PLAN_FALLBACK[normalizePlanId(planId)] || null;
}

/** Resolve display amounts for the selected currency (API USD fields or fallback map). */
export function planAmountsForCurrency(
  plan: PublicPlan,
  currency: BillingCurrency
): {
  monthly: number | null;
  yearly: number | null;
  onetime: number | null;
  insight: number | null;
} {
  const businessQuote = normalizePlanId(plan.plan_id) === "business_onprem";
  if (currency === "INR") {
    return {
      monthly: businessQuote ? null : toNullableNumber(plan.price_monthly_inr),
      yearly: businessQuote ? null : toNullableNumber(plan.price_yearly_inr),
      onetime: businessQuote ? null : toNullableNumber(plan.price_onetime_inr),
      insight: insightUnavailable(plan) ? null : toNullableNumber(plan.insight_price_inr_month),
    };
  }
  const fb = usdFallback(plan.plan_id);
  return {
    monthly:
      businessQuote ? null : toNullableNumber(plan.price_monthly_usd) ?? fb?.monthly ?? null,
    yearly: businessQuote ? null : toNullableNumber(plan.price_yearly_usd) ?? fb?.yearly ?? null,
    onetime:
      businessQuote ? null : toNullableNumber(plan.price_onetime_usd) ?? fb?.onetime ?? null,
    insight:
      insightUnavailable(plan) ? null : toNullableNumber(plan.insight_price_usd_month) ??
      fb?.insightMonthly ??
      null,
  };
}

/** Strip internal licence notes from public plan blurbs. */
export function publicPlanDescription(plan: PublicPlan): string | null {
  const raw = (plan.description || "").trim();
  if (!raw) return null;
  return (
    raw
      .replace(
        /\s*;?\s*HA layout issued as nodes=\d+ in the licence file\.?/gi,
        ""
      )
      .replace(/\(\s*\)/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([.;])/g, "$1")
      .replace(/\s+,/g, ",")
      .trim() || null
  );
}

/**
 * Catalogue anchors for marketing copy (must match PricingExplorer / API free +
 * enterprise caps). Prefer these over hard-coded “2 devices / 500” strings.
 */
export const HOSTED_FREE_DEVICE_CAP = 25;
export const HOSTED_ENTERPRISE_DEVICE_LABEL = "5,000+";

/** One-line hosted scale blurb for homepage / product sections. */
export function hostedPlanDeviceScaleLabel(): string {
  return `Plans from Free (${HOSTED_FREE_DEVICE_CAP} devices) to Enterprise (${HOSTED_ENTERPRISE_DEVICE_LABEL})`;
}

export function formatDeviceCap(plan: PublicPlan): string {
  const id = normalizePlanId(plan.plan_id);
  const n = toNullableNumber(plan.max_devices);
  if (id === "enterprise") return HOSTED_ENTERPRISE_DEVICE_LABEL;
  if (id === "enterprise_onprem") return "50,000+";
  if (n == null) return "By quote";
  return fmtLimit(n);
}

export function formatMonthlyCell(
  plan: PublicPlan,
  currency: BillingCurrency = "INR"
): string {
  const { monthly, onetime } = planAmountsForCurrency(plan, currency);
  if (isFreePlan(plan)) return formatMoney(0, currency);
  if (onetime != null && onetime > 0 && monthly == null) {
    return `${formatMoney(onetime, currency)} one-time`;
  }
  if (isQuoteOnly(plan) && monthly == null) return "Quote";
  if (monthly != null) return formatMoney(monthly, currency);
  return "Quote";
}

export function formatYearlyCell(
  plan: PublicPlan,
  currency: BillingCurrency = "INR"
): string {
  const { yearly } = planAmountsForCurrency(plan, currency);
  if (isFreePlan(plan)) return formatMoney(0, currency);
  if (normalizePlanId(plan.plan_id) === "business_onprem") return "Quote";
  if (yearly != null && yearly > 0) return formatMoney(yearly, currency);
  if (isQuoteOnly(plan)) return "—";
  return "—";
}

export function planKindOf(plan: PublicPlan): DeploymentKind {
  const kind = String(plan.plan_kind || "").toLowerCase();
  if (kind === "onprem") return "onprem";
  const id = normalizePlanId(plan.plan_id);
  if (id.includes("onprem") || id === "forever") return "onprem";
  return "hosted";
}

export function planPriceForPeriod(
  plan: PublicPlan,
  period: BillingPeriod,
  currency: BillingCurrency = "INR"
): number | null {
  if (isFreePlan(plan)) return 0;
  const { monthly, yearly, onetime } = planAmountsForCurrency(plan, currency);
  if (onetime != null && onetime > 0 && monthly == null) {
    return onetime;
  }
  return period === "yearly" ? yearly : monthly;
}

export function yearlyEffectiveMonthly(
  plan: PublicPlan,
  currency: BillingCurrency = "INR"
): number | null {
  const { yearly } = planAmountsForCurrency(plan, currency);
  if (yearly == null || yearly <= 0) return null;
  return Math.round(yearly / 12);
}

export function yearlySavingsLabel(
  plan: PublicPlan,
  currency: BillingCurrency = "INR"
): string | null {
  const { monthly, yearly } = planAmountsForCurrency(plan, currency);
  if (monthly == null || yearly == null || monthly <= 0 || yearly <= 0) {
    return null;
  }
  const monthsPaid = yearly / monthly;
  if (monthsPaid <= 10.2) return "2 months free";
  const saved = monthly * 12 - yearly;
  if (saved <= 0) return null;
  return `Save ${formatMoney(saved, currency)} / year`;
}

export function planSignupUrl(
  planId: string,
  period: BillingPeriod,
  currency: BillingCurrency = "INR"
): string {
  const id = normalizePlanId(planId);
  if (planKindOf({ plan_id: id } as PublicPlan) === "onprem") {
    // On-prem lives on the Licence Portal — never hosted app signup.
    const url = new URL(LICENCES_PORTAL_URL);
    url.searchParams.set("planId", id);
    url.searchParams.set("period", period);
    url.searchParams.set("currency", currency);
    if (
      id === "forever" ||
      id === "enterprise_onprem" ||
      id.startsWith("business") ||
      id.startsWith("scale")
    ) {
      url.searchParams.set("mode", "quote");
    } else {
      url.searchParams.set("mode", "buy");
    }
    return url.toString();
  }
  const url = new URL(APP_SIGNUP_URL);
  url.searchParams.set("planId", id);
  url.searchParams.set("period", period);
  url.searchParams.set("currency", currency);
  return url.toString();
}

export function formatRetention(days: number | null | undefined, kind: DeploymentKind): string {
  if (kind === "onprem") {
    if (days == null) return "Your storage";
  }
  if (days == null) return "—";
  const n = Number(days);
  if (!Number.isFinite(n)) return "—";
  if (n === 60) return "60 days";
  if (n === 90) return "90 days";
  if (n === 274) return "9 months";
  if (n === 548) return "18 months";
  if (n === 731) return "24 months";
  if (n % 30 === 0 && n >= 60) {
    const months = Math.round(n / 30.44);
    if (months >= 2) return `${months} months`;
  }
  return `${n.toLocaleString("en-IN")} days`;
}

export function formatDps(value: number | null | undefined): string {
  if (value == null) return "—";
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  return `${n.toLocaleString("en-IN")} DP/s`;
}

/** Max points in one second (safety valve). null = no per-second ceiling. */
export function formatBurst(value: number | null | undefined): string {
  if (value == null) return "None (DP/s only)";
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return "None (DP/s only)";
  return `${n.toLocaleString("en-IN")} / sec`;
}

/** Sustained DP/s from fleet size. */
export function sustainedDps(
  devices: number,
  keysPerSend: number,
  intervalSec: number
): number | null {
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

/** Seconds in a 30-day month — for steady-rate volume translation only (not a quota). */
export const SECONDS_PER_30_DAY_MONTH = 30 * 24 * 60 * 60; // 2,592,000

/**
 * Steady 24/7 volume if you used the full sustained DP/s all month.
 * Not a monthly bucket — the plan limit remains DP/s (1-hour rolling average).
 */
export function formatSteadyMonthlyDp(
  dps: number | null | undefined
): string | null {
  const n = toNullableNumber(dps);
  if (n == null || n < 0) return null;
  const total = n * SECONDS_PER_30_DAY_MONTH;
  if (total >= 1_000_000_000) {
    return `≈ ${(total / 1_000_000_000).toFixed(2)}B DP/mo at steady 24/7`;
  }
  if (total >= 1_000_000) {
    const m = total / 1_000_000;
    const rounded = m >= 100 ? m.toFixed(0) : m.toFixed(1);
    return `≈ ${rounded}M DP/mo at steady 24/7`;
  }
  return `≈ ${Math.round(total).toLocaleString("en-IN")} DP/mo at steady 24/7`;
}

export function popularPlanId(kind: DeploymentKind): string {
  return kind === "hosted" ? "startup" : "sme_onprem";
}

export function sortPlans(plans: PublicPlan[]): PublicPlan[] {
  return [...plans].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
}

export function filterPlansByKind(
  plans: PublicPlan[],
  kind: DeploymentKind
): PublicPlan[] {
  return sortPlans(plans.filter((p) => planKindOf(p) === kind));
}
