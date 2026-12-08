import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqPageContent from '@/app/components/FaqPageContent';
import { allFaqItems } from '@/content/faq';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';

const baseUrl = siteOrigin();
const title = 'FAQ — Autoconnecto';
const description =
  'Plant buyer FAQ: lab-proven Modbus, on-premise Connected licences, INR DP/s pricing (not per device). Free plan, invoices, support.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/faq` },
  ...shareMeta(baseUrl, '/faq', title, description),
};

export default function FaqPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqItems().map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <FaqPageContent />
      <Footer />
    </main>
  );
}
