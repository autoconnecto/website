import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhyAutoconnectoContent from '@/app/components/WhyAutoconnectoContent';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();
const title = 'Why Autoconnecto — IoT for India';
const description =
  'Why Autoconnecto: visual rule engine, Android FCM lock-screen push, DP/s with 1-hour average, Lite ₹999 and Maker 8 DP/s, white-label from Startup, INR India-hosted.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl('/why-autoconnecto') },
  ...shareMeta(baseUrl, '/why-autoconnecto', title, description),
};

export default function WhyAutoconnectoPage() {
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
            url: `${baseUrl}/why-autoconnecto`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
          }),
        }}
      />
      <Header />
      <WhyAutoconnectoContent />
      <Footer />
    </main>
  );
}
