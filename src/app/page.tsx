import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import DashboardSection from '@/app/components/DashboardSection';
import CapabilityIndexSection from '@/app/components/CapabilityIndexSection';
import FeaturesSection from '@/app/components/FeaturesSection';
import ScaleSection from '@/app/components/ScaleSection';
import DevelopersSection from '@/app/components/DevelopersSection';
import ContactSection from '@/app/components/ContactSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import PostsSection from '@/app/components/PostsSection';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';

const baseUrl = siteOrigin();

export const metadata: Metadata = {
  title: 'Autoconnecto — IIoT for plants & OEMs in India',
  description:
    'SCADA Design Board, visual rule chains (JavaScript Script & REST Webhook), Edge Console, 1-hour DP/s gating, Android app, Plant OEE. Hosted INR or on-prem.',
  alternates: { canonical: canonicalUrl('/') },
  openGraph: {
    type: 'website',
    url: `${baseUrl}/`,
    title: 'Autoconnecto — IIoT for plants & OEMs in India',
    description:
      'SCADA Design Board, rule chains, Edge Console, DP/s gating, Android app, Plant OEE. India-hosted.',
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
    title: 'Autoconnecto — IIoT for plants & OEMs in India',
    description:
      'SCADA Design Board, rule chains, Edge Console, DP/s gating, Android app, Plant OEE.',
    images: [`${baseUrl}/images/og-dashboard.png`],
  },
};

export default function LandingPage() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      {/* Structured Data - WebPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Autoconnecto — IIoT for plants and OEMs in India',
            description:
              'SCADA Design Board, visual rule chains with JavaScript Script and REST Webhook nodes, Edge Console, 1-hour rolling average DP/s gating, Android app, Plant OEE. Readings are stored.',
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

      {/* SoftwareApplication JSON-LD lives once in root layout.tsx */}

      {/* Background atmosphere */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }} />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>

      <Header />
      <HeroSection />
      <CapabilityIndexSection />
      <DashboardSection />
      <FeaturesSection />
      <ScaleSection />
      <DevelopersSection />
      {/* LinkedIn notes stay as HTML links in PostsSection only.
          Do not emit SocialMediaPosting / DiscussionForumPosting JSON-LD here —
          those posts live on LinkedIn; empty author/datePublished made Google
          Search Console report discussion-forum structured-data errors. */}
      <PostsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}