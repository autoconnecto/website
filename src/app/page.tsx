import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import DashboardSection from '@/app/components/DashboardSection';
import FactoryProblemsSection from '@/app/components/FactoryProblemsSection';
import LiveInDaysSection from '@/app/components/LiveInDaysSection';
import PricingPreviewSection from '@/app/components/PricingPreviewSection';
import FounderCredibilitySection from '@/app/components/FounderCredibilitySection';
import UnderTheHoodSection from '@/app/components/UnderTheHoodSection';
import FeaturesSection from '@/app/components/FeaturesSection';
import ScaleSection from '@/app/components/ScaleSection';
import ContactSection from '@/app/components/ContactSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import PostsSection from '@/app/components/PostsSection';
import { siteOrigin } from '@/lib/siteOrigin';

const baseUrl = siteOrigin();

export const metadata: Metadata = {
  title: 'Autoconnecto — live visibility for Indian factories',
  description:
    'Stop power penalties, diesel theft, and spoilage before the bill arrives. Connect existing panels, DG sets, and cold rooms. INR plans from ₹999/mo. 30-day free trial.',
  alternates: { canonical: `${baseUrl}/` },
  openGraph: {
    type: 'website',
    url: `${baseUrl}/`,
    title: 'Autoconnecto — live visibility for Indian factories',
    description:
      'Live visibility and phone alerts from your existing meters and machines. INR plans. Hosted in India or on your servers.',
    siteName: 'Autoconnecto',
    images: [
      {
        url: `${baseUrl}/images/og-dashboard.png`,
        width: 1200,
        height: 630,
        alt: 'Autoconnecto Widget Gallery dashboard with live gauges',
        type: 'image/png',
      },
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autoconnecto — live visibility for Indian factories',
    description:
      'Live visibility and phone alerts from your existing meters and machines. INR plans. Hosted in India or on your servers.',
    images: [`${baseUrl}/images/og-dashboard.png`],
  },
};

export default function LandingPage() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Autoconnecto — live visibility for Indian factories',
            description:
              'Connect existing panels, DG sets, and cold rooms. Live alerts. INR plans. 30-day free trial.',
            url: `${baseUrl}/`,
            image: `${baseUrl}/assets/images/app_logo.png`,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Autoconnecto',
              url: baseUrl,
            },
          }),
        }}
      />

      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
          style={{
            background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
          style={{
            background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
          }}
        />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>

      <Header />
      <HeroSection />
      <DashboardSection />
      <FactoryProblemsSection />
      <LiveInDaysSection />
      <PricingPreviewSection />
      <FounderCredibilitySection />
      <UnderTheHoodSection />
      <FeaturesSection />
      <ScaleSection />
      <PostsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
