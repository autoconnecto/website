import type { PublicPlan } from "@/types/plan";
import { sustainedDps } from "@/lib/plans";

export type PlanFit = "fits" | "over" | "burst";

export { sustainedDps };

/**
 * Size a fleet against one catalogue plan.
 * Fits = sustained need ≤ plan DP/s (and one POST keys ≤ burst when burst is set).
 * No “tight” band — anything under the sold DP/s is Fits.
 */
export function classifyPlanFit(
  need: number,
  keysPerSend: number,
  plan: Pick<PublicPlan, "dps_included" | "dps_burst">
): PlanFit {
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

export const PLAN_FIT_LABEL: Record<PlanFit, string> = {
  fits: "Fits",
  over: "Over DP/s",
  burst: "One POST over burst",
};
