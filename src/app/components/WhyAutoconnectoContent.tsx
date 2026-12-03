import {
  ALARM_NOTIFICATIONS_DOCS_URL,
  APP_SIGNUP_URL,
  DOCS_PRICING_URL,
  DOCS_URL,
  MOBILE_APP_DOWNLOAD_URL,
} from '@/config/links';

const PILLARS = [
  {
    title: 'Visual rule engine',
    body: 'Automate on ingest: filter, transform, notify, webhooks, downlink. Profile Alarm Rules and the rule engine both run — use each for the condition it owns.',
    href: `${DOCS_URL}guide/rule-engine.html`,
    linkLabel: 'Rule engine docs',
  },
  {
    title: 'Android lock-screen push',
    body: 'Alarms reach the Autoconnecto Android app via FCM — no per-alert SMS fee. Tap opens Alarms (does not acknowledge). Email and Telegram remain available.',
    href: ALARM_NOTIFICATIONS_DOCS_URL,
    linkLabel: 'Alarm notifications',
  },
  {
    title: 'Clear DP/s metering',
    body: 'The plan cap is sustained DP/s on a 1-hour rolling average. Short bursts and reconnect flushes are fine; all-day over-rate is throttled, never auto-billed. Pricing also shows ≈ DP/mo at steady 24/7 as a translation only — not a monthly bucket. Hosted Maker–Business can add +2 DP/s packs.',
    href: DOCS_PRICING_URL,
    linkLabel: 'How limits work',
  },
  {
    title: 'INR plans that scale devices',
    body: 'Hosted Free → Lite ₹999 (4 DP/s, 50 devices) → Maker ₹3,299 (8 DP/s, 100 devices) → Startup → SME → Business. White-label web UI from Startup. India-hosted cloud and local support.',
    href: '/pricing/',
    linkLabel: 'Pricing',
  },
  {
    title: 'Built for plant operators',
    body: 'Live dashboards, shared attributes that survive power cycle, Solutions templates, and the same login on web and Android. On-prem packages ship Docker images with Connected licence when you need your own servers.',
    href: '/product/',
    linkLabel: 'Product overview',
  },
] as const;

export default function WhyAutoconnectoContent() {
  return (
    <div className="relative">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div
          className="absolute top-0 left-1/4 w-[520px] h-[520px] rounded-full blur-[120px] opacity-20"
          style={{
            background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)',
          }}
        />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>

      <div className="pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
            Autoconnecto
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
            Why Autoconnecto
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            The hosted IoT stack Indian OEMs, integrators, and plant teams actually
            buy: rule engine, lock-screen alerts, honest rate limits, and INR plans
            with room for devices — without USD cliffs or per-message SMS for every
            threshold.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={APP_SIGNUP_URL}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(14,165,233,0.25)]"
            >
              Start free
            </a>
            <a
              href="/pricing/"
              className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary/50"
            >
              See pricing
            </a>
          </div>
        </div>

        <div className="max-w-3xl mx-auto mt-16 space-y-12">
          {PILLARS.map((p) => (
            <section key={p.title} className="border-t border-border/60 pt-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                {p.title}
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
              <a
                href={p.href}
                className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
                {...(p.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {p.linkLabel} →
              </a>
            </section>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16 rounded-2xl border border-border/80 bg-card/40 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Who it is for
          </h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Industrial monitoring, energy and utilities, OEMs shipping connected
            products, and system integrators who need multi-site assets, INR billing,
            and operators on phone and desktop. Prefer your own servers? On-prem
            licences activate at{' '}
            <a
              href="https://licences.autoconnecto.in"
              className="text-primary hover:underline"
            >
              licences.autoconnecto.in
            </a>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a
              href={MOBILE_APP_DOWNLOAD_URL}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Android app
            </a>
            <span className="text-muted-foreground">·</span>
            <a
              href={`${DOCS_URL}about/why-autoconnecto.html`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Same page in docs
            </a>
            <span className="text-muted-foreground">·</span>
            <a href="/llms.txt" className="text-primary hover:underline">
              AI guide (llms.txt)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
