import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobilePageContent from '@/app/components/MobilePageContent';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();
const title = 'Mobile apps — Autoconnecto iPhone TestFlight & Android APK';
const description =
  'Install Autoconnecto on iPhone via TestFlight (App Store when live), or download the Android APK. Same login as the web app for field dashboards and alarms.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl('/mobile') },
  ...shareMeta(baseUrl, '/mobile', title, description),
};

export default function MobilePage() {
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
            url: `${baseUrl}/mobile`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <MobilePageContent />
      <Footer />
    </main>
  );
}
