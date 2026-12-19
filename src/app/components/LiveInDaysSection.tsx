const steps = [
  {
    n: '1',
    title: 'Connect what you already have',
    body: 'Tie into existing electrical panels, DG sets, cold rooms, and meters. No rip-and-replace for a first site.',
  },
  {
    n: '2',
    title: 'Watch every meter & machine on one screen',
    body: 'Live dashboards and rankings so the shift lead and owner see the same numbers—on web or phone.',
  },
  {
    n: '3',
    title: 'Act before small faults become expensive',
    body: 'Instant alerts when power factor slips, a DG runs off-schedule, or a cold room drifts. Fix it on the floor the same day.',
  },
];

export default function LiveInDaysSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-secondary/10" aria-labelledby="live-in-days-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2
            id="live-in-days-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-foreground mb-4"
          >
            Live in days, not months
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Three steps from first connection to acting on the plant floor.
          </p>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl border border-border/80 bg-background/60 p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary text-sm font-bold mb-4">
                {step.n}
              </span>
              <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
