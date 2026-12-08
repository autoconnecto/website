import Link from 'next/link';
import { FOUNDER_EMAIL, SUPPORT_PHONE } from '@/config/links';

const phoneDisplay = '+91 92121 00555';

export default function AboutPageContent() {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        Autoconnecto
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        About Autoconnecto
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
        Autoconnecto is an India-built industrial IoT platform for plants and OEMs:
        connect devices, store readings, run alarms and visual rule chains, design
        SCADA boards, and operate on hosted INR plans or on-prem licences.
      </p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Founder
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Autoconnecto is founded and led by a retired Colonel of the Indian Army with an
        engineering background from IIT Bombay. After 22 years of commissioned service,
        he held leadership roles at Airtel and Tata Docomo. He builds Autoconnecto himself
        for Indian factory and OEM buyers who need a serious platform without a foreign
        SaaS stack or opaque pricing.
      </p>
      <ul className="mt-6 space-y-3 text-muted-foreground">
        <li>
          <strong className="text-foreground font-medium">Education:</strong> IIT Bombay
        </li>
        <li>
          <strong className="text-foreground font-medium">Service:</strong> 22 years,
          Indian Army (retired Colonel)
        </li>
        <li>
          <strong className="text-foreground font-medium">Industry:</strong> Leadership at
          Airtel and Tata Docomo
        </li>
        <li>
          <strong className="text-foreground font-medium">Product:</strong> Autoconnecto —
          hosted and on-prem IIoT from India
        </li>
      </ul>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Why that matters to enterprise buyers
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Vendor credibility for plant automation is not a logo wall. You get a founder who
        understands field operations, Indian telecom-scale systems, and the discipline of
        long service — reachable on phone and email for pilots, white-label, and on-prem.
      </p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Contact
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Enterprise and partnerships:{' '}
        <a className="text-primary hover:underline" href={`mailto:${FOUNDER_EMAIL}`}>
          {FOUNDER_EMAIL}
        </a>
        <br />
        Phone:{' '}
        <a className="text-primary hover:underline" href={`tel:${SUPPORT_PHONE}`}>
          {phoneDisplay}
        </a>
      </p>

      <p className="mt-10 text-sm text-muted-foreground">
        Product spine:{' '}
        <Link href="/why-autoconnecto" className="text-primary hover:underline">
          Why Autoconnecto
        </Link>
        {' · '}
        <Link href="/compare" className="text-primary hover:underline">
          Compare
        </Link>
        {' · '}
        <Link href="/product" className="text-primary hover:underline">
          Product
        </Link>
        {' · '}
        <a
          href="https://docs.autoconnecto.in/about/founder.html"
          className="text-primary hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Docs — Founder
        </a>
      </p>
    </div>
  );
}
