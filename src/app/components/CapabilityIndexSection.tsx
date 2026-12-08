import Link from 'next/link';

/**
 * Crawlable HTML capability index for homepage SEO / AI citation.
 * Keep claims aligned with the live product (Script = sandboxed JavaScript;
 * Android APK ships today; iOS native store listing is not claimed here).
 */
const CAPABILITIES = [
  {
    title: 'SCADA Design Board',
    body:
      'Plant mimic builder with process and power symbols, pipe joins, telemetry bindings, and optional command confirm. Embed on dashboards with the SCADA Board widget.',
    href: 'https://docs.autoconnecto.in/guide/scada-boards.html',
    external: true,
  },
  {
    title: 'Visual Rule Chains — JavaScript Script & REST Webhook nodes',
    body:
      'Graph automation on ingest: filter, transform, sandboxed JavaScript Script nodes, REST Webhook actions, notify, attributes, and commands. Profile Alarm Rules and the chain both run when both exist.',
    href: 'https://docs.autoconnecto.in/guide/rule-engine.html',
    external: true,
  },
  {
    title: 'Edge Console UI',
    body:
      'Autoconnecto Edge on a Linux box, PC, or Raspberry Pi: local MQTT, disk store-and-forward, local thresholds, and a browser Edge Console for queue, alarms, and LAN controls while the WAN is down.',
    href: '/edge-offline-gateway',
    external: false,
  },
  {
    title: '1-hour rolling average rate gating (DP/s)',
    body:
      'Plan caps are sustained data points per second on a one-hour rolling average — not a monthly bucket. Short bursts are fine; all-day over-rate is throttled, never auto-billed.',
    href: 'https://docs.autoconnecto.in/about/pricing.html',
    external: true,
  },
  {
    title: 'Android companion app',
    body:
      'Same login as the web app. Monitor live telemetry and manage alarms on the go. Lock-screen push via FCM when configured. APK on GitHub Releases.',
    href: 'https://github.com/autoconnecto/autoconnecto-mobile/releases/latest',
    external: true,
  },
  {
    title: 'Plant OEE & factory automation',
    body:
      'PlantOee Solution board with Availability, Performance, and Quality from machine keys. Built for Indian factory monitoring and OEE dashboards on hosted or on-prem Autoconnecto.',
    href: '/plant-oee-factory-automation',
    external: false,
  },
] as const;

export default function CapabilityIndexSection() {
  return (
    <section id="capabilities" className="py-16 relative scroll-mt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
          High-value capabilities
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
          What Autoconnecto includes in plain text
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Named platform capabilities for plant and OEM buyers — not only in screenshots
          or behind login. Full detail lives in docs and the product pages linked below.
        </p>
        <ul className="mt-10 space-y-8">
          {CAPABILITIES.map((c) => (
            <li key={c.title} className="border-b border-border pb-8 last:border-0">
              <h3 className="font-display text-xl font-semibold text-foreground tracking-tight">
                {c.external ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {c.title}
                  </a>
                ) : (
                  <Link href={c.href} className="hover:text-primary transition-colors">
                    {c.title}
                  </Link>
                )}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{c.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          Also see{' '}
          <Link href="/compare" className="text-primary hover:underline">
            Compare Autoconnecto
          </Link>
          ,{' '}
          <Link href="/about" className="text-primary hover:underline">
            About the founder
          </Link>
          , and{' '}
          <Link href="/case-studies" className="text-primary hover:underline">
            deployment proof points
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
