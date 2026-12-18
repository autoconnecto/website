"use client";

import { useEffect, useState } from "react";
import type { PublicPlan } from "@/types/plan";
import { getPublicPlans } from "@/lib/publicPlans";
import { publicPlanDescription } from "@/lib/plans";
import PricingExplorer from "@/app/components/PricingExplorer";

/**
 * Build-time plans are the SSR/SEO fallback. On the client we re-fetch
 * `/plans.json` so Platform Admin catalogue publishes can update www without
 * waiting for a full Next rebuild (Admin → /api/plans → website-dist/plans.json).
 */
export default function PricingPlansServer() {
  const [plans, setPlans] = useState<PublicPlan[]>(() => getPublicPlans());

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/plans.json", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data) || cancelled) return;
        const next = [...data]
          .map((plan: PublicPlan) => ({
            ...plan,
            description: publicPlanDescription(plan),
          }))
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
        setPlans(next);
      } catch {
        /* keep build-time plans */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return <PricingExplorer plans={plans} />;
}
