import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getCaseStudy, type CaseStudy } from '@/content/caseStudies';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();

export function caseStudyMetadata(slug: string): Metadata {
  const c = getCaseStudy(slug);
  if (!c) return { title: 'Case study — Autoconnecto' };
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: canonicalUrl(c.path) },
    ...shareMeta(baseUrl, c.path, c.title, c.description),
  };
}

function StudyBody({ c }: { c: CaseStudy }) {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        Anonymized case study
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        {c.h1}
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{c.summary}</p>

      <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="border border-border rounded-xl p-4">
          <dt className="text-muted-foreground">Industry</dt>
          <dd className="mt-1 font-medium text-foreground">{c.industry}</dd>
        </div>
        <div className="border border-border rounded-xl p-4">
          <dt className="text-muted-foreground">Region</dt>
          <dd className="mt-1 font-medium text-foreground">{c.region}</dd>
        </div>
        <div className="border border-border rounded-xl p-4">
          <dt className="text-muted-foreground">Devices</dt>
          <dd className="mt-1 font-medium text-foreground">{c.devices.toLocaleString('en-IN')}</dd>
        </div>
        <div className="border border-border rounded-xl p-4">
          <dt className="text-muted-foreground">Sustained ingest</dt>
          <dd className="mt-1 font-medium text-foreground">{c.sustainedDps}</dd>
        </div>
        <div className="border border-border rounded-xl p-4">
          <dt className="text-muted-foreground">Hosting</dt>
          <dd className="mt-1 font-medium text-foreground">{c.hosting}</dd>
        </div>
        <div className="border border-border rounded-xl p-4">
          <dt className="text-muted-foreground">Connectivity</dt>
          <dd className="mt-1 font-medium text-foreground">{c.connectivity.join(' · ')}</dd>
        </div>
      </dl>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Challenge
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">{c.challenge}</p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Solution
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">{c.solution}</p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Outcome
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">{c.outcome}</p>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Stack
      </h2>
      <ul className="mt-4 list-disc pl-5 space-y-2 text-muted-foreground">
        {c.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="mt-14 font-display text-2xl font-semibold text-foreground tracking-tight">
        Related
      </h2>
      <ul className="mt-4 space-y-2 text-muted-foreground">
        {c.links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a
                href={l.href}
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-primary hover:underline">
                {l.label}
              </Link>
            )}
          </li>
        ))}
        <li>
          <Link href="/case-studies" className="text-primary hover:underline">
            All case studies
          </Link>
        </li>
      </ul>

      <p className="mt-10 text-xs text-muted-foreground/80 leading-relaxed">
        Anonymized deployment profile for buyer evaluation. Customer names withheld.
        Sustained DP/s is on Autoconnecto’s 1-hour rolling average model. Fleet
        numbers founder-approved 8 Dec 2026 (Asia/Calcutta).
      </p>
    </div>
  );
}

export default function CaseStudyRoutePage({ slug }: { slug: string }) {
  const c = getCaseStudy(slug);
  if (!c) {
    return (
      <main className="relative min-h-screen overflow-x-hidden bg-background">
        <Header />
        <div className="pt-24 pb-20 max-w-3xl mx-auto px-4">
          <h1 className="text-2xl text-foreground">Case study not found</h1>
          <Link href="/case-studies" className="text-primary underline mt-4 inline-block">
            Back to case studies
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: c.h1,
            description: c.description,
            url: `${baseUrl}${c.path}`,
            about: {
              '@type': 'SoftwareApplication',
              name: 'Autoconnecto',
            },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <StudyBody c={c} />
      <Footer />
    </main>
  );
}
