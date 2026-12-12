import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MOBILE_APP_DOWNLOAD_URL, MOBILE_APP_VERSION, SUPPORT_EMAIL } from '@/config/links';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';

const baseUrl = siteOrigin();
const title = 'Mobile app — Autoconnecto';
const description = 'Download the Autoconnecto Android app or request iPhone TestFlight access.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/mobile/` },
  ...shareMeta(baseUrl, '/mobile/', title, description),
};

export default function MobilePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0D1829] to-[#0B1120]" />
        <div className="noise-overlay absolute inset-0 opacity-30" />
      </div>
      <Header />
      <div className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            Autoconnecto
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
            Mobile app
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Monitor telemetry and manage alarms on the go with your Autoconnecto account.
          </p>
          <div className="mt-10 space-y-4">
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-xl font-semibold text-foreground">Android</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Download the Android APK v{MOBILE_APP_VERSION}.
              </p>
              <a className="mt-4 inline-block font-semibold text-primary" href={MOBILE_APP_DOWNLOAD_URL}>
                Download Android APK
              </a>
            </section>
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-xl font-semibold text-foreground">iPhone</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Request TestFlight access from support. App Store availability follows when Apple publishes.
              </p>
              <a className="mt-4 inline-block font-semibold text-primary" href={`mailto:${SUPPORT_EMAIL}?subject=TestFlight%20access`}>
                Request TestFlight access
              </a>
            </section>
          </div>
          <a className="mt-8 inline-block text-sm font-semibold text-primary" href="https://docs.autoconnecto.in/mobile/">
            Mobile app documentation
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}
