"use client";

import React, { useMemo, useState } from "react";
import type { PublicPlan } from "@/types/plan";
import {
  filterPlansByKind,
  formatBurst,
  formatDps,
  planDisplayName,
} from "@/lib/plans";
import {
  classifyPlanFit,
  PLAN_FIT_LABEL,
  sustainedDps,
  type PlanFit,
} from "@/lib/dpsCalculator";

const FIT_CLASS: Record<PlanFit, string> = {
  fits: "text-emerald-400",
  over: "text-rose-400",
  burst: "text-rose-400",
};

export default function DpsCalculator({ plans }: { plans: PublicPlan[] }) {
  const [devices, setDevices] = useState(25);
  const [keys, setKeys] = useState(4);
  const [intervalSec, setIntervalSec] = useState(30);

  const need = useMemo(
    () => sustainedDps(devices, keys, intervalSec),
    [devices, keys, intervalSec]
  );

  const hosted = useMemo(
    () => filterPlansByKind(plans, "hosted").slice(0, 7),
    [plans]
  );

  return (
    <section
      id="dps-calculator"
      className="mt-16 scroll-mt-28 rounded-2xl border border-border/80 bg-secondary/20 p-6 sm:p-8"
      aria-labelledby="dps-calculator-heading"
    >
      <h2
        id="dps-calculator-heading"
        className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2"
      >
        DP/s calculator
      </h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-2xl leading-relaxed">
        Sustained rate = devices × keys per send ÷ seconds between sends. Compare
        to each plan&apos;s DP/s. Burst is checked against keys in one POST (not
        the all-day rate). A rate at or under plan DP/s is Fits. Starting example
        below: <strong className="text-foreground">25 × 4 ÷ 30 = 3.33 DP/s</strong>.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <label className="block text-sm">
          <span className="text-muted-foreground">Devices</span>
          <input
            type="number"
            min={1}
            max={100000}
            value={devices}
            onChange={(e) => setDevices(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted-foreground">Keys per send</span>
          <input
            type="number"
            min={1}
            max={50000}
            value={keys}
            onChange={(e) => setKeys(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted-foreground">Seconds between sends</span>
          <input
            type="number"
            min={1}
            max={86400}
            value={intervalSec}
            onChange={(e) => setIntervalSec(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
          />
        </label>
      </div>

      <p className="text-sm text-foreground mb-4">
        Needed sustained rate:{" "}
        <strong>
          {need == null
            ? "—"
            : `${need.toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })} DP/s`}
        </strong>
        {keys > 0 ? (
          <span className="text-muted-foreground">
            {" "}
            · one POST = {keys.toLocaleString("en-IN")} points (vs plan burst)
          </span>
        ) : null}
      </p>

      <div className="overflow-x-auto rounded-xl border border-border/80">
        <table className="w-full text-sm text-left min-w-[520px]">
          <caption className="sr-only">
            Hosted plan fit for the calculator inputs
          </caption>
          <thead className="bg-secondary/60 text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Plan</th>
              <th className="px-4 py-3 font-semibold">DP/s</th>
              <th className="px-4 py-3 font-semibold">Burst</th>
              <th className="px-4 py-3 font-semibold">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {hosted.map((plan) => {
              const fit =
                need == null ? "over" : classifyPlanFit(need, keys, plan);
              return (
                <tr key={plan.plan_id} className="text-foreground">
                  <th scope="row" className="px-4 py-3 font-medium">
                    {planDisplayName(plan)}
                  </th>
                  <td className="px-4 py-3">{formatDps(plan.dps_included)}</td>
                  <td className="px-4 py-3">{formatBurst(plan.dps_burst)}</td>
                  <td className={`px-4 py-3 font-semibold ${FIT_CLASS[fit]}`}>
                    {PLAN_FIT_LABEL[fit]}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-muted-foreground leading-relaxed max-w-3xl">
        Free example: 2 DP/s and burst 100. Sending 150 keys in one second is
        refused; 100 once is OK when the hour and daily budgets have room; 100
        every second only lasts until a budget is used up (the hour budget is
        ~7,200 points).
        Free also has a daily limit of 172,800 data points. Docs:{" "}
        <a
          href="https://docs.autoconnecto.in/about/pricing.html#how-limits-work"
          className="text-primary hover:underline"
        >
          How limits work
        </a>
        .
      </p>
    </section>
  );
}
