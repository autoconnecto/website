import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PilotKitsPageContent from '@/app/components/PilotKitsPageContent';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';

const baseUrl = siteOrigin();
const title = 'Turnkey Pilot Kits — Autoconnecto';
const description =
  'Plug-and-play Smart Energy & Cold-Chain pilot kits with 12 months Lite, 30-minute commissioning, and 30-day money-back. From ₹14,500 + GST.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/pilot-kits` },
  ...shareMeta(baseUrl, '/pilot-kits', title, description),
};

export default function PilotKitsPage() {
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
            url: `${baseUrl}/pilot-kits`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <PilotKitsPageContent />
      <Footer />
    </main>
  );
}
