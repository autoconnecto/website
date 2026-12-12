/**
 * Mirror of backend/src/plans/usd-prices.ts (proposed 3 Dec 2026).
 * Prefer plan.price_*_usd from /api/plans or /plans.json when present.
 * Keep in sync when Raj edits dollar amounts.
 */

export type BillingCurrency = "INR" | "USD";

const STORAGE_KEY = "ac_pricing_currency";

export const USD_PLAN_FALLBACK: Record<
  string,
  {
    monthly: number | null;
    yearly: number | null;
    onetime: number | null;
    insightMonthly: number | null;
  }
> = {
  free: { monthly: 0, yearly: null, onetime: null, insightMonthly: null },
  lite: { monthly: 13, yearly: 130, onetime: null, insightMonthly: null },
  maker: { monthly: 49, yearly: 490, onetime: null, insightMonthly: 13 },
  startup: { monthly: 129, yearly: 1290, onetime: null, insightMonthly: 39 },
  sme: { monthly: 359, yearly: 3590, onetime: null, insightMonthly: 79 },
  business: { monthly: 659, yearly: 6590, onetime: null, insightMonthly: 139 },
  enterprise: {
    monthly: null,
    yearly: null,
    onetime: null,
    insightMonthly: null,
  },
  startup_onprem: {
    monthly: 89,
    yearly: 890,
    onetime: null,
    insightMonthly: 39,
  },
  sme_onprem: {
    monthly: 269,
    yearly: 2690,
    onetime: null,
    insightMonthly: 79,
  },
  business_onprem: {
    monthly: null,
    yearly: null,
    onetime: null,
    insightMonthly: 139,
  },
  scale_onprem: {
    monthly: 1299,
    yearly: null,
    onetime: null,
    insightMonthly: 309,
  },
  enterprise_onprem: {
    monthly: null,
    yearly: null,
    onetime: null,
    insightMonthly: null,
  },
  forever: {
    monthly: null,
    yearly: null,
    onetime: 4599,
    insightMonthly: null,
  },
};

export const USD_DPS_PACK = { monthly: 5, yearly: 50 } as const;
export const USD_MOBILE_APP = {
  monthly: 89,
  yearly: 890,
  setup: 929,
} as const;

export function detectDefaultCurrency(): BillingCurrency {
  if (typeof window === "undefined") return "INR";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "USD" || stored === "INR") return stored;
  } catch {
    /* ignore */
  }
  try {
    const lang = String(navigator.language || "").toLowerCase();
    if (lang === "en-in" || lang.endsWith("-in")) return "INR";
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "INR";
  } catch {
    /* ignore */
  }
  // Non-India → USD catalogue; India stays INR. Visitor can still toggle.
  return "USD";
}

export function persistCurrency(c: BillingCurrency): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, c);
  } catch {
    /* ignore */
  }
}
