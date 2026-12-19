import { FOUNDER_EMAIL, SUPPORT_PHONE } from '@/config/links';

const SUPPORT_PHONE_DISPLAY = '+91 92121 00555';

export default function FounderCredibilitySection() {
  return (
    <section
      className="py-16 sm:py-20 px-4 sm:px-6"
      aria-labelledby="founder-heading"
    >
      <div className="max-w-3xl mx-auto rounded-2xl border border-border/80 bg-card/50 p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          Founder
        </p>
        <h2
          id="founder-heading"
          className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground mb-4"
        >
          Built by an engineer who has run real industrial automation on the
          plant floor
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          <strong className="text-foreground">Col. Raj Kumar (Retd.)</strong> —
          IIT Bombay alumnus and former senior telecom leader, based in Jaipur —
          built Autoconnecto after years of hands-on industrial IoT deployments.
          One engagement wirelessly automated roughly forty interdependent tanks
          at a chemical plant, freeing about fifty people&apos;s worth of
          manpower from manual rounds (client not named).
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Talk directly:{' '}
          <a
            className="text-primary hover:underline"
            href={`tel:${SUPPORT_PHONE}`}
          >
            {SUPPORT_PHONE_DISPLAY}
          </a>
          {' · '}
          <a
            className="text-primary hover:underline"
            href={`mailto:${FOUNDER_EMAIL}`}
          >
            {FOUNDER_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
