import {
  LICENCES_PORTAL_URL,
} from '@/config/links';

const items = [
  {
    title: 'Modbus lab-proven',
    body: 'AVH-14-M1 + USR DR154 · XY-MD02 on the same path. OPC UA / BACnet / Sparkplug via gateway when turned on.',
    href: '/compatible-hardware',
  },
  {
    title: 'Fully on-premise',
    body: 'Connected licences keep data and runtime on your servers. Hosted India cloud when you want SaaS.',
    href: LICENCES_PORTAL_URL,
    external: true,
  },
  {
    title: 'INR DP/s pricing',
    body: 'Not per device. Sustained DP/s + device headroom. Public calculator before you buy.',
    href: '/pricing#dps-calculator',
  },
];

type Props = {
  /** Slightly denser padding under a page hero */
  compact?: boolean;
};

export default function PlantBuyersStrip({ compact = false }: Props) {
  return (
    <section
      aria-label="For plant buyers"
      className={compact ? 'px-4 sm:px-6 mb-16' : 'px-4 sm:px-6 py-10 sm:py-12'}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              For plant buyers
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Modbus. On-prem. INR DP/s.
            </h2>
          </div>
          <a
            href="/faq#plant-buyers"
            className="text-sm font-medium text-primary hover:underline shrink-0"
          >
            Plant FAQ →
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="block rounded-2xl border border-border/80 bg-[#0D1829]/50 px-5 py-5 hover:border-primary/40 transition-colors"
            >
              <p className="text-sm font-semibold text-foreground mb-2">
                {item.title}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.body}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
