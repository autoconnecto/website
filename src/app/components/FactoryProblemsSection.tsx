import Icon from '@/components/ui/AppIcon';

const cards = [
  {
    icon: 'BoltIcon' as const,
    title: 'Stop Power-Factor Penalties & Demand Spikes',
    body: 'See live power factor and demand on the meters you already have. Get alerted when a shift drifts into penalty territory—before the utility bill locks it in.',
  },
  {
    icon: 'FireIcon' as const,
    title: 'Catch DG Fuel Theft & Unplanned Runtime',
    body: 'Know when a generator starts, how long it runs, and whether runtime matches the shift log. Spot unauthorized runs and fuel loss without standing at the DG room.',
  },
  {
    icon: 'CubeIcon' as const,
    title: 'Prevent Cold-Room & Storage Spoilage',
    body: 'Temperature and humidity from your cold rooms and stores, with phone alerts when a chamber drifts. Act in minutes, not after the next opening stock check.',
  },
  {
    icon: 'BellAlertIcon' as const,
    title: 'Instant Alerts From Your Existing Panels',
    body: 'Android lock-screen push, Telegram, email, and SMS via webhook—routed from the same thresholds your plant already cares about. No new meters required to start.',
  },
];

export default function FactoryProblemsSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6" aria-labelledby="factory-faults-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2
            id="factory-faults-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-foreground mb-4"
          >
            Built for the faults that quietly drain factory margins
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Plain problems plant owners feel every month—not protocol jargon.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-border/80 bg-card/40 p-6 sm:p-7"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/20 flex items-center justify-center mb-4">
                <Icon name={card.icon} size={18} className="text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
