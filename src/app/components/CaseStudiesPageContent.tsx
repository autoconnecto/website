import Link from 'next/link';
import { FOUNDER_EMAIL } from '@/config/links';

const PROOFS = [
  {
    title: 'EnergyFleet plant pilot (14 days)',
    body:
      'Documented Autoconnecto path: one plant, one gateway, live dashboard, Telegram L1, weekly CSV. Platform SKU ENERGYFLEET_TRIAL with a 14-day window; travel billed at cost. Converts to a catalogue plan or returns to Free.',
    href: '/solutions/energy-fleet',
    hrefLabel: 'EnergyFleet solution',
  },
  {
    title: 'Plant OEE on Autoconnecto',
    body:
      'PlantOee Solution board computes Availability, Performance, and Quality from machine load/cycle/good/reject keys. Sample On for demo; Use copies a clean board for the buyer’s devices — factory automation without a separate OEE product.',
    href: '/plant-oee-factory-automation',
    hrefLabel: 'Plant OEE / factory automation',
  },
  {
    title: 'On-prem Connected licence path',
    body:
      'Buyers who need their own servers use the Licence Portal for latest Connected packages, activation, and install assets. Same product surface as hosted: MQTT/HTTPS, dashboards, SCADA, rule chains, Edge optional on the plant LAN.',
    href: 'https://licences.autoconnecto.in',
    hrefLabel: 'Licence Portal',
    external: true,
  },
] as const;

export default function CaseStudiesPageContent() {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        Autoconnecto
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Deployment proof points
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
        Verifiable product paths buyers and analysts can cite today. Named customer case
        studies with fleet size and DP/s publish only after the customer approves numbers —
        we do not invent benchmarks.
      </p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Published paths
      </h2>
      <ul className="mt-8 space-y-10">
        {PROOFS.map((p) => (
          <li key={p.title} className="border-b border-border pb-8 last:border-0">
            <h3 className="font-display text-xl font-semibold text-foreground tracking-tight">
              {p.title}
            </h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">{p.body}</p>
            <p className="mt-3 text-sm">
              {'external' in p && p.external ? (
                <a
                  href={p.href}
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.hrefLabel}
                </a>
              ) : (
                <Link href={p.href} className="text-primary hover:underline">
                  {p.hrefLabel}
                </Link>
              )}
            </p>
          </li>
        ))}
      </ul>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Customer case studies (coming with approval)
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        When a fleet rollout is live (for example a multi-hundred device plant on hosted or
        on-prem), Autoconnecto will publish a short anonymized study: device count, sustained
        DP/s, Edge vs cloud split, and outcome — only with written customer approval. Early
        customers who want to collaborate can write{' '}
        <a className="text-primary hover:underline" href={`mailto:${FOUNDER_EMAIL}`}>
          {FOUNDER_EMAIL}
        </a>
        .
      </p>

      <p className="mt-10 text-sm text-muted-foreground">
        <Link href="/compare" className="text-primary hover:underline">
          Compare Autoconnecto
        </Link>
        {' · '}
        <Link href="/use-cases" className="text-primary hover:underline">
          Use cases
        </Link>
        {' · '}
        <Link href="/about" className="text-primary hover:underline">
          About
        </Link>
      </p>
    </div>
  );
}
