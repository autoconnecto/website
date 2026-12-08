import Link from 'next/link';
import { FOUNDER_EMAIL } from '@/config/links';
import {
  listCaseStudies,
  totalCaseStudyDevices,
} from '@/content/caseStudies';

const PROOFS = [
  {
    title: 'EnergyFleet plant pilot (14 days)',
    body:
      'Documented Autoconnecto path: one plant, one gateway, live dashboard, Telegram L1, weekly CSV. Platform SKU ENERGYFLEET_TRIAL with a 14-day window; travel billed at cost.',
    href: '/solutions/energy-fleet',
    hrefLabel: 'EnergyFleet solution',
  },
  {
    title: 'Plant OEE on Autoconnecto',
    body:
      'PlantOee Solution board: Availability, Performance, and Quality from machine keys. Sample On for demo; Use for the buyer’s devices.',
    href: '/plant-oee-factory-automation',
    hrefLabel: 'Plant OEE / factory automation',
  },
  {
    title: 'On-prem Connected licence path',
    body:
      'Licence Portal for latest Connected packages, activation, and install assets. Same product surface as hosted, on customer servers.',
    href: 'https://licences.autoconnecto.in',
    hrefLabel: 'Licence Portal',
    external: true,
  },
] as const;

const studies = listCaseStudies();
const totalDevices = totalCaseStudyDevices();

export default function CaseStudiesPageContent() {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        Autoconnecto
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Case studies &amp; deployment proof points
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
        Anonymized fleet deployments across gateways, direct MQTT, and LoRaWAN —
        plus product paths buyers can verify. Five published profiles total{' '}
        <strong className="text-foreground font-medium">
          {totalDevices.toLocaleString('en-IN')} devices
        </strong>
        .
      </p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Anonymized fleet case studies
      </h2>
      <ul className="mt-8 space-y-10">
        {studies.map((c) => (
          <li key={c.slug} className="border-b border-border pb-8 last:border-0">
            <h3 className="font-display text-xl font-semibold text-foreground tracking-tight">
              <Link href={c.path} className="hover:text-primary transition-colors">
                {c.h1}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {c.devices.toLocaleString('en-IN')} devices · {c.sustainedDps} ·{' '}
              {c.hosting} · {c.connectivity.join(' · ')}
            </p>
            <p className="mt-2 text-muted-foreground leading-relaxed">{c.summary}</p>
            <p className="mt-3 text-sm">
              <Link href={c.path} className="text-primary hover:underline">
                Read case study
              </Link>
            </p>
          </li>
        ))}
      </ul>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Product paths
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

      <p className="mt-10 text-sm text-muted-foreground leading-relaxed">
        Want a named study after your rollout? Write{' '}
        <a className="text-primary hover:underline" href={`mailto:${FOUNDER_EMAIL}`}>
          {FOUNDER_EMAIL}
        </a>
        .{' '}
        <Link href="/compare" className="text-primary hover:underline">
          Compare
        </Link>
        {' · '}
        <Link href="/about" className="text-primary hover:underline">
          About
        </Link>
      </p>
    </div>
  );
}
