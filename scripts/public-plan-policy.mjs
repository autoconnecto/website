export function applyPublicPlanPolicy(plans) {
  return plans.map((plan) => {
    const id = String(plan.plan_id || '').trim().toLowerCase();
    if (id === 'free') {
      return { ...plan, telemetry_per_day: 172800 };
    }
    if (id === 'lite') {
      return { ...plan, insight_price_inr_month: null, insight_price_usd_month: null };
    }
    if (id === 'business_onprem') {
      return {
        ...plan,
        is_quote_only: true,
        price_monthly_inr: null,
        price_yearly_inr: null,
        price_onetime_inr: null,
        price_monthly_usd: null,
        price_yearly_usd: null,
        price_onetime_usd: null,
        insight_price_inr_month: null,
        insight_price_usd_month: null,
      };
    }
    return plan;
  });
}
