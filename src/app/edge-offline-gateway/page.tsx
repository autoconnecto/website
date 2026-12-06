import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UseCasePageContent from '@/app/components/UseCasePageContent';
import { getUseCase } from '@/content/useCases';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const page = getUseCase('edge-offline-gateway')!;
const baseUrl = siteOrigin();

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: canonicalUrl(page.path) },
  ...shareMeta(baseUrl, page.path, page.title, page.description),
};

export default function EdgeOfflineGatewayPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: page.title,
            description: page.description,
            url: `${baseUrl}${page.path}`,
            isPartOf: { '@type': 'WebSite', name: 'Autoconnecto', url: baseUrl },
            about: {
              '@type': 'SoftwareApplication',
              name: 'Autoconnecto Edge',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Windows, Linux',
            },
          }),
        }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <UseCasePageContent page={page} />
      <Footer />
    </main>
  );
}
