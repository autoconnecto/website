import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CaseStudiesPageContent from '@/app/components/CaseStudiesPageContent';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();
const title = 'Deployment proof points — Autoconnecto case studies';
const description =
  'EnergyFleet pilot, Plant OEE, and on-prem licence paths. Customer fleet case studies publish after approval — no invented benchmarks.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl('/case-studies') },
  ...shareMeta(baseUrl, '/case-studies', title, description),
};

export default function CaseStudiesPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: title,
            description,
            url: `${baseUrl}/case-studies`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <CaseStudiesPageContent />
      <Footer />
    </main>
  );
}
