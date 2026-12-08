import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutPageContent from '@/app/components/AboutPageContent';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();
const title = 'About Autoconnecto — founder & company';
const description =
  'Autoconnecto founder: IIT Bombay, retired Colonel (22 years Indian Army), Airtel and Tata Docomo leadership. India IIoT for plants and OEMs.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl('/about') },
  ...shareMeta(baseUrl, '/about', title, description),
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: title,
            description,
            url: `${baseUrl}/about`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
            mainEntity: {
              '@type': 'Organization',
              name: 'Autoconnecto',
              url: baseUrl,
              email: 'founder@autoconnecto.in',
              telephone: '+91-92121-00555',
            },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <AboutPageContent />
      <Footer />
    </main>
  );
}
