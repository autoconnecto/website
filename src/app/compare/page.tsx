import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ComparePageContent from '@/app/components/ComparePageContent';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();
const title = 'Compare Autoconnecto — IIoT for Indian factories';
const description =
  'Capability table for factory automation and OEE in India: SCADA Design Board, visual rule chains, Edge Console, DP/s gating, Android app, hosted and on-prem.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl('/compare') },
  ...shareMeta(baseUrl, '/compare', title, description),
};

export default function ComparePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            description,
            url: `${baseUrl}/compare`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <ComparePageContent />
      <Footer />
    </main>
  );
}
