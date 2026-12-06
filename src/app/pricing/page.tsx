import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PricingPlansServer from '@/app/components/PricingPlansServer';
import { getPublicPlans } from '@/lib/publicPlans';
import { buildPricingJsonLd } from '@/lib/pricingJsonLd';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();

const plans = getPublicPlans();

const pricingTitle = 'Pricing — Autoconnecto';
/** Keep under ~160 chars; name Lite + Maker DP/s so crawlers/AI see the live ladder. */
const pricingDescription =
  'Hosted Free → Lite ₹999 (4 DP/s) → Maker ₹3,299 (8 DP/s) → Startup → SME → Business. On-prem Startup–Scale + Forever. INR ex-GST. Machine-readable: /plans.json.';

export const metadata: Metadata = {
  title: pricingTitle,
  description: pricingDescription,
  alternates: {
    canonical: canonicalUrl('/pricing'),
    types: {
      'application/json': `${baseUrl}/plans.json`,
    },
  },
  ...shareMeta(baseUrl, '/pricing/', pricingTitle, pricingDescription),
};

export default function PricingPage() {
  const pricingJsonLd = buildPricingJsonLd(plans, baseUrl);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div
          className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15"
          style={{
            background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)',
          }}
        />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>

      <Header />
      <PricingPlansServer />
      <Footer />
    </main>
  );
}
