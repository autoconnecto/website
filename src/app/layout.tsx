import React from 'react';
import type { Metadata, Viewport } from 'next';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const baseUrl = siteOrigin();

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Autoconnecto — IoT for plants and OEMs',
    template: '%s',
  },
  description:
    'Hosted and on-prem IoT for plants and OEMs in India. MQTT and HTTPS, Insight analytics as an add-on, alarms, white-label from Startup upward.',
  keywords: [
    'IoT platform',
    'MQTT',
    'ESP32 MQTT',
    'ESP32 IoT dashboard',
    'device management',
    'dashboards',
    'OTA firmware',
    'shared attributes',
    'IoT analytics',
    'white-label',
    'rule engine',
    'IoT alarms',
    'India IoT',
    'system integrator IoT',
  ],
  authors: [{ name: 'Autoconnecto' }],
  creator: 'Autoconnecto',
  publisher: 'Autoconnecto',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: canonicalUrl('/'),
  },
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: canonicalUrl('/'),
    siteName: 'Autoconnecto',
    title: 'Autoconnecto — IoT for plants and OEMs',
    description:
      'Hosted IoT for plants and OEMs in India. MQTT, HTTPS, Analytics, alarms, white-label.',
    images: [
      {
        url: '/images/og-dashboard.png',
        width: 1200,
        height: 630,
        alt: 'Autoconnecto Widget Gallery dashboard with live gauges',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autoconnecto — IoT for plants and OEMs',
    description:
      'Hosted IoT for plants and OEMs in India. MQTT, HTTPS, Analytics, alarms, white-label.',
    images: ['/images/og-dashboard.png'],
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt — site summary for AI assistants" />
        <link rel="alternate" type="text/plain" href="/ai.txt" title="AI.txt — machine-readable site index" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Autoconnecto',
              url: `${baseUrl}/`,
              description:
                'Hosted IoT platform for plants and OEMs in India. Readings are stored. Analytics answers from those readings.',
              publisher: {
                '@type': 'Organization',
                name: 'Autoconnecto',
                url: `${baseUrl}/`,
              },
              inLanguage: 'en-IN',
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Autoconnecto',
              legalName: 'Autoconnecto',
              alternateName: ['Autoconnecto IoT'],
              url: `${baseUrl}/`,
              logo: `${baseUrl}/assets/images/app_logo.png`,
              description:
                'Autoconnecto is a hosted and on-prem IoT platform for plants and OEMs in India.',
              email: 'support@autoconnecto.in',
              sameAs: [
                'https://www.autoconnecto.in/',
                'https://app.autoconnecto.in/',
                'https://docs.autoconnecto.in/',
                'https://www.autoconnecto.in/support',
                'https://t.me/autoconnecto_community',
                'https://www.linkedin.com/showcase/145223603/',
                'https://www.youtube.com/@AutoconnectoIoT',
                'https://github.com/autoconnecto',
              ],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  contactType: 'customer support',
                  email: 'support@autoconnecto.in',
                  telephone: '+91-92121-00555',
                  availableLanguage: ['en', 'hi'],
                  areaServed: 'IN',
                  url: `${baseUrl}/support`,
                },
                {
                  '@type': 'ContactPoint',
                  contactType: 'customer support',
                  name: 'Telegram',
                  url: 'https://t.me/autoconnecto_community',
                  availableLanguage: ['en', 'hi'],
                  areaServed: 'IN',
                },
                {
                  '@type': 'ContactPoint',
                  contactType: 'sales',
                  email: 'founder@autoconnecto.in',
                  telephone: '+91-92121-00555',
                  availableLanguage: ['en', 'hi'],
                  areaServed: 'IN',
                },
              ],
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Villa-71, Galaxy Enclave, Mahindra SEZ Road, Kalwara',
                addressLocality: 'Jaipur',
                addressRegion: 'Rajasthan',
                postalCode: '302037',
                addressCountry: 'IN',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Autoconnecto',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://app.autoconnecto.in/',
              description:
                'Hosted multi-tenant IoT platform: MQTT and HTTPS ingest, stored telemetry, live dashboards, alarms, rule engine, OTA, and ESP32 SDK.',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'INR',
                url: `${baseUrl}/pricing`,
              },
              publisher: {
                '@type': 'Organization',
                name: 'Autoconnecto',
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}