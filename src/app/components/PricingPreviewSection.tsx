'use client';

import React, { useEffect, useState } from 'react';
import type { PublicPlan } from '@/types/plan';
import {
  filterPlansByKind,
  formatInr,
  isFreePlan,
  isQuoteOnly,
  normalizePlanId,
  planDisplayName,
} from '@/lib/plans';
import { APP_SIGNUP_URL } from '@/config/links';

/** Factory-facing framing — limits still come from catalogue (unchanged). */
const FACTORY_FRAME: Record<string, string> = {
  free: 'Try the platform on a small site — up to 25 devices (meters & machines)',
  lite: '5–25 energy meters, 1–2 DG sets — bridge from trial',
  maker: '25–100 meters & machines on one plant',
  startup: 'Multi-bay site or small OEM fleet',
  sme: 'Larger plant or multi-site OEM',
  business: 'High ingest / large fleets',
};

function factoryFrame(plan: PublicPlan): string {
  const id = normalizePlanId(plan.plan_id);
  if (FACTORY_FRAME[id]) return FACTORY_FRAME[id];
  if (plan.max_devices != null) {
    return `Up to ${plan.max_devices.toLocaleString('en-IN')} devices · ${plan.dps_included ?? '—'} DP/s`;
  }
  return plan.description || '';
}

export default function PricingPreviewSection() {
  const [plans, setPlans] = useState<PublicPlan[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/plans.json', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as PublicPlan[];
        if (!cancelled && Array.isArray(data)) setPlans(data);
      } catch {
        /* keep empty — section still shows link to /pricing */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const hosted = filterPlansByKind(plans, 'hosted').filter(
    (p) => !isQuoteOnly(p) || isFreePlan(p)
  );
  const preview = hosted.slice(0, 4);

  return (
    <section
      className="py-16 sm:py-20 px-4 sm:px-6"
      aria-labelledby="pricing-preview-heading"
      id="pricing-preview"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            id="pricing-preview-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-foreground mb-4"
          >
            Plain-English pricing
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            INR catalogue prices are unchanged. Sized for how a plant talks about
            meters and machines—full DP/s calculator on the pricing page.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {preview.map((plan) => {
            const free = isFreePlan(plan);
            const name = free ? '30-Day Free Trial' : planDisplayName(plan);
            const price = free
              ? '₹0'
              : formatInr(plan.price_monthly_inr);
            return (
              <article
                key={plan.plan_id}
                className="rounded-2xl border border-border/80 bg-card/40 p-5 flex flex-col"
              >
                <h3 className="font-semibold text-foreground mb-1">{name}</h3>
                <p className="text-2xl font-display font-bold text-foreground mb-1">
                  {price}
                  {!free ? (
                    <span className="text-sm font-sans font-normal text-muted-foreground">
                      /mo
                    </span>
                  ) : null}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-3">
                  {factoryFrame(plan)}
                </p>
                {free ? (
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
                    25 devices · 2 DP/s · 10 users · 10 dashboards · 60-day
                    retention during trial
                  </p>
                ) : (
                  <p className="text-[11px] text-muted-foreground mb-3">
                    {plan.dps_included ?? '—'} DP/s ·{' '}
                    {plan.max_devices != null
                      ? `${plan.max_devices.toLocaleString('en-IN')} devices`
                      : '—'}
                  </p>
                )}
                <a
                  href={free ? APP_SIGNUP_URL : '/pricing'}
                  target={free ? '_blank' : undefined}
                  rel={free ? 'noopener noreferrer' : undefined}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {free ? 'Start free trial →' : 'See plan →'}
                </a>
              </article>
            );
          })}
        </div>

        <div className="rounded-xl border border-border/60 bg-secondary/20 px-5 py-4 text-sm text-muted-foreground leading-relaxed mb-6">
          <strong className="text-foreground">30-Day Free Trial lifecycle:</strong>{' '}
          full access for 30 days → emails on Day 14, 23, and 28 → read-only
          grace Days 31–45 (view / export / upgrade; ingestion paused) →
          permanent purge on Day 46. Limits during the trial stay at 25 devices,
          2 DP/s, 172,800 DP/day, 10 users, 10 dashboards, 60-day retention.
        </div>

        <p className="text-center text-sm text-muted-foreground mb-2">
          Catalogue caps: Free (25 devices) · Enterprise (5,000+)
        </p>
        <p className="text-center text-sm">
          <a href="/pricing" className="text-primary font-semibold hover:underline">
            Full pricing, on-prem &amp; DP/s calculator →
          </a>
        </p>
      </div>
    </section>
  );
}
