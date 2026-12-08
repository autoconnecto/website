import Link from 'next/link';

/**
 * Factual capability compare for factory / IIoT buyers.
 * Do not name competitor products on this page.
 */
const ROWS: Array<{ area: string; autoconnecto: string }> = [
  {
    area: 'Hosting',
    autoconnecto:
      'Hosted multi-node in India (INR plans) and Connected on-prem packages from the Licence Portal',
  },
  {
    area: 'Rate model',
    autoconnecto:
      'DP/s plan caps on a 1-hour rolling average — not a silent monthly overage pool',
  },
  {
    area: 'SCADA',
    autoconnecto:
      'SCADA Design Board with process/power symbols, bindings, and dashboard embed',
  },
  {
    area: 'Automation',
    autoconnecto:
      'Visual Rule Chains with JavaScript Script nodes and REST Webhook actions; profile Alarm Rules also run',
  },
  {
    area: 'Edge offline',
    autoconnecto:
      'Autoconnecto Edge site box: local MQTT, disk queue, local thresholds, Edge Console UI',
  },
  {
    area: 'Factory OEE',
    autoconnecto:
      'PlantOee Solution — Availability, Performance, Quality from machine keys',
  },
  {
    area: 'Mobile',
    autoconnecto:
      'Android companion APK with the same login; lock-screen push when FCM is configured',
  },
  {
    area: 'Hardware paths',
    autoconnecto:
      'ESP32 Arduino SDK, Python on Raspberry Pi / Linux SBC, STM32 starter path, Modbus via gateway',
  },
  {
    area: 'Data store',
    autoconnecto:
      'Time-series on TimescaleDB; readings and attributes stored by the platform (no save node)',
  },
  {
    area: 'White-label',
    autoconnecto: 'Tenant branding from Startup upward; OEM / integrator path documented',
  },
  {
    area: 'Export',
    autoconnecto:
      'CSV readings/alarms; JSON export for dashboards, profiles, rule engines, SCADA, assets',
  },
  {
    area: 'Support',
    autoconnecto:
      'India phone + email + Telegram; founder contact for enterprise and on-prem',
  },
];

export default function ComparePageContent() {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        Autoconnecto
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Compare Autoconnecto for factory IIoT
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
        Clear facts for buyers evaluating an industrial IoT platform in India for factory
        automation, OEE, energy, and OEM white-label — hosted or on-premise. This page
        describes Autoconnecto only.
      </p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Capability table
      </h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="py-3 pr-4 font-semibold text-foreground">Area</th>
              <th className="py-3 font-semibold text-foreground">Autoconnecto</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.area} className="border-b border-border/80 align-top">
                <th scope="row" className="py-3 pr-4 font-medium text-foreground whitespace-nowrap">
                  {row.area}
                </th>
                <td className="py-3 text-muted-foreground leading-relaxed">{row.autoconnecto}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Best fit
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Indian plants and OEMs who want MQTT/HTTPS ingest, stored telemetry, SCADA Design
        Board, visual rule chains, Edge offline, Android field access, and INR pricing —
        without building their own broker, Timescale cluster, and operator UI.
      </p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Next steps
      </h2>
      <ul className="mt-4 space-y-2 text-muted-foreground">
        <li>
          <Link href="/plant-oee-factory-automation" className="text-primary hover:underline">
            Plant OEE / factory automation
          </Link>
        </li>
        <li>
          <Link href="/use-cases" className="text-primary hover:underline">
            Use cases hub
          </Link>
        </li>
        <li>
          <Link href="/pricing" className="text-primary hover:underline">
            Pricing (INR)
          </Link>
        </li>
        <li>
          <Link href="/about" className="text-primary hover:underline">
            About the founder
          </Link>
        </li>
        <li>
          <a
            href="https://app.autoconnecto.in/signup"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start on Free
          </a>
        </li>
      </ul>
    </div>
  );
}
