"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { PublicPlan } from "@/types/plan";
import {
  type BillingCurrency,
  type BillingPeriod,
  type DeploymentKind,
  filterPlansByKind,
  formatBurst,
  formatDeviceCap,
  formatDps,
  formatMoney,
  formatMonthlyCell,
  formatRetention,
  formatSteadyMonthlyDp,
  formatYearlyCell,
  fmtLimit,
  isFreePlan,
  insightUnavailable,
  isQuoteOnly,
  normalizePlanId,
  planAmountsForCurrency,
  planDisplayName,
  planSignupUrl,
  popularPlanId,
  publicPlanDescription,
  yearlyEffectiveMonthly,
  yearlySavingsLabel,
} from "@/lib/plans";
import {
  USD_DPS_PACK,
  USD_MOBILE_APP,
  detectDefaultCurrency,
  persistCurrency,
} from "@/lib/usdPrices";
import DpsCalculator from "@/app/components/DpsCalculator";

function Segmented<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (next: T) => void;
  options: { id: T; label: string; hint?: string }[];
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-border/80 bg-secondary/40 p-1"
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`min-w-[9.5rem] rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
              active
                ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(14,165,233,0.25)]"
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}
          >
            <span className="block">{opt.label}</span>
            {opt.hint ? (
              <span
                className={`mt-0.5 block text-[11px] font-normal ${
                  active ? "text-primary-foreground/80" : "text-muted-foreground/80"
                }`}
              >
                {opt.hint}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function PlanFeature({
  label,
  value,
  hint,
  emphasis,
}: {
  label: string;
  value: string;
  /** Secondary line (e.g. steady monthly equivalent — not the quota). */
  hint?: string | null;
  emphasis?: boolean;
}) {
  return (
    <li className="flex items-start justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right">
        <span
          className={`block ${
            emphasis ? "font-semibold text-foreground" : "font-medium text-foreground"
          }`}
        >
          {value}
        </span>
        {hint ? (
          <span className="mt-0.5 block text-[11px] font-normal text-muted-foreground leading-snug">
            {hint}
          </span>
        ) : null}
      </span>
    </li>
  );
}

export function PlanCard({
  plan,
  kind,
  period,
  currency,
}: {
  plan: PublicPlan;
  kind: DeploymentKind;
  period: BillingPeriod;
  currency: BillingCurrency;
}) {
  const id = String(plan.plan_id).toLowerCase();
  const free = isFreePlan(plan);
  const quote = isQuoteOnly(plan);
  const popular = id === popularPlanId(kind);
  const { monthly, yearly, onetime, insight } = planAmountsForCurrency(
    plan,
    currency
  );
  const effMonthly = yearlyEffectiveMonthly(plan, currency);
  const savings = yearlySavingsLabel(plan, currency);
  const blurb = publicPlanDescription(plan);
  const taxNote = currency === "USD" ? "excl. tax" : "ex-GST";

  const onpremSelfServe =
    kind === "onprem" &&
    (id === "startup_onprem" || id === "sme_onprem");
  const ctaHref = quote
    ? "/#contact"
    : planSignupUrl(
        plan.plan_id,
        period === "yearly" && yearly != null && yearly > 0 ? "yearly" : "monthly",
        currency
      );
  const ctaLabel = quote
    ? "Talk to us"
    : free
      ? "Start 30-Day Free Trial"
      : onpremSelfServe
        ? "Buy licence"
        : kind === "onprem"
          ? "Request licence"
          : "Get started";

  let priceBlock: React.ReactNode;
  if (free) {
    priceBlock = (
      <p className="font-display text-4xl font-bold text-foreground tracking-tight">
        {formatMoney(0, currency)}
        <span className="ml-1 text-base font-normal text-muted-foreground">/ month</span>
      </p>
    );
  } else if (onetime != null && onetime > 0 && monthly == null) {
    priceBlock = (
      <>
        <p className="font-display text-3xl font-bold text-foreground tracking-tight">
          {formatMoney(onetime, currency)}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          one-time · 20% AMC / year from year 2 · {taxNote}
        </p>
      </>
    );
  } else if (quote) {
    priceBlock = (
      <p className="font-display text-3xl font-bold text-foreground tracking-tight">
        Quote only
        <span className="ml-2 text-base font-normal text-muted-foreground">
          · limits below
        </span>
      </p>
    );
  } else if (period === "yearly" && yearly != null && yearly > 0) {
    priceBlock = (
      <>
        <p className="font-display text-4xl font-bold text-foreground tracking-tight">
          {formatMoney(effMonthly, currency)}
          <span className="ml-1 text-base font-normal text-muted-foreground">
            / month
          </span>
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {formatMoney(yearly, currency)} billed yearly
          {savings ? ` · ${savings}` : null}
          {` · ${taxNote}`}
        </p>
      </>
    );
  } else {
    priceBlock = (
      <>
        <p className="font-display text-4xl font-bold text-foreground tracking-tight">
          {formatMoney(monthly, currency)}
          <span className="ml-1 text-base font-normal text-muted-foreground">
            / month
          </span>
        </p>
        {yearly != null && yearly > 0 ? (
          <p className="text-sm text-muted-foreground mt-1">
            or {formatMoney(yearly, currency)} / year
            {savings ? ` (${savings})` : null}
            {` · ${taxNote}`}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground mt-1">{taxNote}</p>
        )}
      </>
    );
  }

  const retention = formatRetention(plan.retention_days, kind);
  const openLimits = kind === "onprem" && !free;

  return (
    <article
      id={`plan-${plan.plan_id}`}
      className={`relative flex flex-col rounded-2xl border bg-card/80 p-6 transition-all duration-300 ${
        popular
          ? "border-primary/60 shadow-[0_0_36px_rgba(14,165,233,0.18)]"
          : "border-border/80 hover:border-primary/35"
      }`}
      aria-labelledby={`plan-${plan.plan_id}-title`}
    >
      {popular ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold tracking-wide">
          Most chosen
        </span>
      ) : null}

      <div className="mb-5">
        <h2
          id={`plan-${plan.plan_id}-title`}
          className="font-display text-xl font-bold text-foreground"
        >
          {planDisplayName(plan)}
        </h2>
        {blurb ? (
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {blurb}
          </p>
        ) : null}
      </div>

      <div className="mb-6 min-h-[4.5rem]">{priceBlock}</div>

      <ul className="space-y-2.5 mb-6 flex-1 border-t border-border/60 pt-5">
        <PlanFeature
          label="Data rate"
          value={formatDps(plan.dps_included)}
          hint={formatSteadyMonthlyDp(plan.dps_included)}
          emphasis
        />
        <PlanFeature
          label="Burst"
          value={formatBurst(plan.dps_burst)}
          hint="Max points in one second (not an all-day rate)"
          emphasis
        />
        <PlanFeature label="Devices" value={formatDeviceCap(plan)} emphasis />
        <PlanFeature label="Data kept" value={retention} emphasis />
        {openLimits ? (
          <PlanFeature label="Users / boards / assets" value="Open on your servers" />
        ) : (
          <>
            <PlanFeature label="Users" value={fmtLimit(plan.max_users)} />
            <PlanFeature label="Dashboards" value={fmtLimit(plan.max_dashboards)} />
            <PlanFeature label="Assets" value={fmtLimit(plan.max_assets)} />
            <PlanFeature label="Rule chains" value={fmtLimit(plan.max_rule_chains)} />
          </>
        )}
        {kind === "onprem" && plan.licence_nodes != null ? (
          <PlanFeature label="Licence nodes" value={fmtLimit(plan.licence_nodes)} />
        ) : null}
        <PlanFeature
          label="White-label web"
          value={plan.whitelabel_enabled ? "Yes" : "No"}
        />
        <PlanFeature
          label="Insight analytics"
          value={
            insightUnavailable(plan)
              ? "Not available"
              : insight != null && insight > 0
              ? `Add-on ${formatMoney(insight, currency)} / mo`
              : "In the quote"
          }
        />
      </ul>

      <a
        href={ctaHref}
        className={`mt-auto inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-sm font-semibold transition-all ${
          popular
            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(14,165,233,0.3)]"
            : "border border-border text-foreground hover:border-primary/50 hover:bg-white/5"
        }`}
      >
        {ctaLabel}
        <span aria-hidden>→</span>
      </a>
    </article>
  );
}

export function ComparisonTable({
  plans,
  kind,
  currency,
}: {
  plans: PublicPlan[];
  kind: DeploymentKind;
  currency: BillingCurrency;
}) {
  const taxNote = currency === "USD" ? "exclude tax" : "exclude GST";
  return (
    <section className="mt-16" aria-labelledby="pricing-comparison-heading">
      <h2
        id="pricing-comparison-heading"
        className="font-display text-2xl font-bold text-foreground text-center mb-2"
      >
        Compare {kind === "hosted" ? "hosted" : "on-prem"} plans
      </h2>
      <p className="text-center text-sm text-muted-foreground mb-6 max-w-2xl mx-auto">
        Prices {taxNote}. Insight is never included automatically — it is an optional
        add-on on Maker and above. ≈ DP/mo is a steady 24/7 translation of DP/s (30-day
        month) — not a monthly bucket. Burst is max points in one second.
      </p>
      <div className="overflow-x-auto rounded-xl border border-border/80">
        <table className="w-full text-sm text-left border-collapse min-w-[820px]">
          <caption className="sr-only">
            Autoconnecto {kind} plan comparison in {currency}
          </caption>
          <thead className="bg-secondary/60 text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Plan
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Monthly
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Yearly
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                DP/s
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Burst
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                ≈ DP/mo (steady)
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Devices
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Data kept
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Insight
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {plans.map((plan) => {
              const { insight } = planAmountsForCurrency(plan, currency);
              return (
                <tr key={plan.plan_id} className="text-foreground">
                  <th scope="row" className="px-4 py-3 font-medium">
                    {planDisplayName(plan)}
                  </th>
                  <td className="px-4 py-3">
                    {formatMonthlyCell(plan, currency)}
                  </td>
                  <td className="px-4 py-3">
                    {formatYearlyCell(plan, currency)}
                  </td>
                  <td className="px-4 py-3">{fmtLimit(plan.dps_included)}</td>
                  <td className="px-4 py-3 text-xs">
                    {formatBurst(plan.dps_burst)}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {formatSteadyMonthlyDp(plan.dps_included)?.replace(
                      " at steady 24/7",
                      ""
                    ) ?? "—"}
                  </td>
                  <td className="px-4 py-3">{formatDeviceCap(plan)}</td>
                  <td className="px-4 py-3">
                    {formatRetention(plan.retention_days, kind)}
                  </td>
                  <td className="px-4 py-3">
                    {insightUnavailable(plan)
                      ? "Not available"
                      : insight != null && insight > 0
                      ? formatMoney(insight, currency)
                      : "Quote"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AddOns({ currency }: { currency: BillingCurrency }) {
  const insightFrom =
    currency === "USD" ? "From $13 / month" : "From ₹999 / month";
  const dpsPack =
    currency === "USD"
      ? `$${USD_DPS_PACK.monthly} / month per pack`
      : "₹349 / month per pack";
  const mobile =
    currency === "USD"
      ? `$${USD_MOBILE_APP.monthly} / month + $${USD_MOBILE_APP.setup} setup`
      : "₹6,899 / month + ₹69,999 setup";
  return (
    <section className="mt-16" aria-labelledby="addons-heading">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2
          id="addons-heading"
          className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3"
        >
          Add-ons
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Optional lines on the same invoice. Nothing here is bundled as free.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            title: "Insight analytics",
            price: insightFrom,
            body: "Opt-in on Maker and above. Price follows the plan. Not available on Free or Lite. Never auto-enabled.",
          },
          {
            title: "Android lock-screen push",
            price: "Included (no per-alert fee)",
            body: "FCM to the Autoconnecto Android app when the platform has push configured. Tap opens Alarms — does not acknowledge. Email and Telegram remain available.",
          },
          {
            title: "+2 DP/s top-up",
            price: dpsPack,
            body: "Hosted Maker to Business only. Stackable up to 400 DP/s total. Above that is Enterprise by quote.",
          },
          {
            title: "White-label mobile app",
            price: mobile,
            body: "Your branded mobile app on paid plans. The standard Autoconnecto app is already available.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border/80 bg-card/60 p-6"
          >
            <h3 className="font-display text-lg font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="mt-2 font-display text-xl font-bold text-primary">
              {item.price}
            </p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function PricingExplorer({ plans }: { plans: PublicPlan[] }) {
  const [kind, setKind] = useState<DeploymentKind>("hosted");
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [currency, setCurrency] = useState<BillingCurrency>("INR");

  useEffect(() => {
    setCurrency(detectDefaultCurrency());
  }, []);

  useEffect(() => {
    persistCurrency(currency);
  }, [currency]);

  const visible = useMemo(() => filterPlansByKind(plans, kind), [plans, kind]);
  const taxShort = currency === "USD" ? "excl. tax" : "ex-GST";

  const planById = useMemo(() => {
    const map = new Map<string, PublicPlan>();
    for (const plan of plans) {
      map.set(normalizePlanId(plan.plan_id), plan);
    }
    return map;
  }, [plans]);

  const workedExampleMonthly = (planId: string) => {
    const plan = planById.get(planId);
    if (!plan) return "—";
    const amounts = planAmountsForCurrency(plan, currency);
    const monthly = amounts.monthly;
    if (monthly == null) return isQuoteOnly(plan) ? "By quote" : "—";
    return `${formatMoney(monthly, currency)} / mo`;
  };

  return (
    <div className="relative pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="font-display text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-4">
            Autoconnecto
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-foreground mb-4">
            Pricing that matches how you run
          </h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            Hosted cloud or your own servers. Toggle <strong className="text-foreground/90 font-medium">INR</strong> or{" "}
            <strong className="text-foreground/90 font-medium">USD</strong> below ({taxShort}).
            Hosted ladder:{" "}
            <strong className="text-foreground/90 font-medium">30-Day Free Trial</strong> (2 DP/s) →{" "}
            <strong className="text-foreground/90 font-medium">Lite</strong> (4 DP/s,
            50 devices) →{" "}
            <strong className="text-foreground/90 font-medium">Maker</strong> (8 DP/s,
            100 devices) → Startup → SME → Business → Enterprise. Clear caps.
            Start free; upgrade in the app. Machine-readable catalogue:{" "}
            <a href="/plans.json" className="text-primary hover:underline">
              /plans.json
            </a>
            .
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 mb-10">
          <Segmented
            ariaLabel="Currency"
            value={currency}
            onChange={setCurrency}
            options={[
              { id: "INR", label: "INR ₹", hint: "India" },
              { id: "USD", label: "USD $", hint: "US & elsewhere" },
            ]}
          />
          <Segmented
            ariaLabel="Deployment"
            value={kind}
            onChange={setKind}
            options={[
              {
                id: "hosted",
                label: "Hosted",
                hint: "We run the servers",
              },
              {
                id: "onprem",
                label: "On your servers",
                hint: "Offline licence file",
              },
            ]}
          />
          <Segmented
            ariaLabel="Billing period"
            value={period}
            onChange={setPeriod}
            options={[
              { id: "monthly", label: "Monthly" },
              { id: "yearly", label: "Yearly", hint: "Usually 2 months free" },
            ]}
          />
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            visible.length >= 5 ? "xl:grid-cols-3" : "xl:grid-cols-3"
          } gap-5 items-stretch`}
        >
          {visible.map((plan) => (
            <PlanCard
              key={plan.plan_id}
              plan={plan}
              kind={kind}
              period={period}
              currency={currency}
            />
          ))}
        </div>

        <AddOns currency={currency} />
        <ComparisonTable plans={visible} kind={kind} currency={currency} />

        <section className="mt-16 max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-3 text-center">
            Worked example: 1,000 devices every 5 seconds
          </h2>
          <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto leading-relaxed">
            Sustained DP/s ≈ devices × keys per send ÷ seconds between sends. Pick the
            plan whose DP/s covers that rate — not a guess from device count alone.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/60 bg-card/40">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border/60 text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Send pattern</th>
                  <th className="px-4 py-3 font-medium">DP/s</th>
                  <th className="px-4 py-3 font-medium">
                    Hosted ({taxShort})
                  </th>
                  <th className="px-4 py-3 font-medium">
                    On your servers ({taxShort})
                  </th>
                </tr>
              </thead>
              <tbody className="text-foreground/90">
                <tr className="border-b border-border/40">
                  <td className="px-4 py-3">1,000 × 1 key / 5 s</td>
                  <td className="px-4 py-3 font-medium">200</td>
                  <td className="px-4 py-3">
                    SME · {workedExampleMonthly("sme")}
                  </td>
                  <td className="px-4 py-3">
                    SME On-Prem · {workedExampleMonthly("sme_onprem")}
                  </td>
                </tr>
                <tr className="border-b border-border/40">
                  <td className="px-4 py-3">1,000 × 2 keys / 5 s</td>
                  <td className="px-4 py-3 font-medium">400</td>
                  <td className="px-4 py-3">
                    Business · {workedExampleMonthly("business")}
                  </td>
                  <td className="px-4 py-3">
                    Business On-Prem · {workedExampleMonthly("business_onprem")}
                  </td>
                </tr>
                <tr className="border-b border-border/40">
                  <td className="px-4 py-3">2 readings as one combined key / 5 s</td>
                  <td className="px-4 py-3 font-medium">200</td>
                  <td className="px-4 py-3">
                    SME · {workedExampleMonthly("sme")}
                  </td>
                  <td className="px-4 py-3">
                    SME On-Prem · {workedExampleMonthly("sme_onprem")}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Key A / 5 s + Key B / 15 s</td>
                  <td className="px-4 py-3 font-medium">≈267</td>
                  <td className="px-4 py-3">SME + +2 DP/s packs, or Business</td>
                  <td className="px-4 py-3">SME On-Prem or quote</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            On-prem keys:{" "}
            <a
              href="https://licences.autoconnecto.in"
              className="text-primary hover:underline"
            >
              licences.autoconnecto.in
            </a>
            {" · "}
            Full write-up:{" "}
            <a
              href="https://docs.autoconnecto.in/about/pricing-fleet-example.html"
              className="text-primary hover:underline"
            >
              Fleet size and DP/s
            </a>
          </p>
        </section>

        <DpsCalculator plans={plans} />

        <section
          className="mt-14 max-w-3xl mx-auto rounded-2xl border border-border/80 bg-secondary/10 p-6"
          aria-labelledby="free-meter-example"
        >
          <h2
            id="free-meter-example"
            className="font-display text-xl font-bold text-foreground mb-3"
          >
            30-Day Free Trial: limits &amp; lifecycle
          </h2>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            The trial is <strong className="text-foreground">2 DP/s</strong> sustained and{" "}
            <strong className="text-foreground">burst 100</strong> (max points in one
            second). The daily limit is <strong className="text-foreground">172,800 data points</strong>.
            Also: 25 devices, 10 users, 10 dashboards, 60-day retention. Burst is not an all-day rate.
          </p>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            <strong className="text-foreground">Lifecycle:</strong> full access for 30
            days → emails on Day 14, 23, and 28 → read-only grace Days 31–45 (view /
            export / upgrade; ingestion paused) → permanent purge on Day 46.
            Upgrading to a paid plan restores full access immediately.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>
              <strong className="text-foreground">150</strong> keys in one second →
              refused (burst).
            </li>
            <li>
              <strong className="text-foreground">100</strong> keys once → accepted when
              the hour and daily budgets have room.
            </li>
            <li>
              Keep sending <strong className="text-foreground">100 every second</strong>{" "}
              → at most about one minute before the 2 DP/s hour budget (7,200
              points/hour) is used, or less if a budget is already partly used.
            </li>
            <li>
              Steady <strong className="text-foreground">~2</strong> points/sec all day
              → fine.
            </li>
          </ul>
        </section>

        <div className="mt-14 max-w-3xl mx-auto space-y-4 text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">What is a data point?</strong> One
            telemetry key/value. A string or JSON value counts as one point per 512
            characters. Two public meters: sustained{" "}
            <strong className="text-foreground">DP/s</strong> (1-hour rolling average)
            and <strong className="text-foreground">burst</strong> (max points in one
            second, shown on each card). Over either → clear 429 message; never
            auto-billed. The 30-Day Free Trial also has a daily limit of 172,800 data points.
            Need more sustained rate on hosted Maker–Business? Buy{" "}
            <strong className="text-foreground">+2 DP/s</strong> packs (₹349 / mo each,
            stackable up to 400 DP/s total). The ≈ DP/mo line on each card is only “if you
            ran flat 24/7 at that DP/s for 30 days.”
          </p>
          <p>
            <strong className="text-foreground">Hosted data kept:</strong> live on
            disk for 30 days, then cold until the plan TTL (Free Trial 60 days · Lite/Maker 90 ·
            Startup 9 months · SME 18 months · Business 24 months). On-prem retention
            is not capped by the licence — it follows your storage.
          </p>
          <p>
            Prices exclude GST (typically 18%). Paid subscriptions are non-refundable
            after activation. Change or cancel from Billing in the app. Machine-readable
            catalogue:{" "}
            <a href="/plans.json" className="text-primary hover:underline">
              /plans.json
            </a>
            {" · "}
            <a
              href="https://docs.autoconnecto.in/about/pricing.html"
              className="text-primary hover:underline"
            >
              Documentation
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
