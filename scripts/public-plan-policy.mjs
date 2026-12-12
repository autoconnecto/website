export function applyPublicPlanPolicy(plans) {
  return plans.map((plan) => {
    const id = String(plan.plan_id || '').trim().toLowerCase();
    if (id === 'free') {
      return { ...plan, telemetry_per_day: 172800 };
    }
    if (id === 'lite') {
      return { ...plan, insight_price_inr_month: null, insight_price_usd_month: null };
    }
    return plan;
  });
}
