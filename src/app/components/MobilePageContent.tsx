import Link from 'next/link';
import {
  FOUNDER_EMAIL,
  MOBILE_APP_DOWNLOAD_URL,
  MOBILE_APP_RELEASES_URL,
  MOBILE_APP_VERSION,
  MOBILE_IOS_APP_STORE_LIVE,
  MOBILE_IOS_APP_STORE_URL,
} from '@/config/links';

export default function MobilePageContent() {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        Autoconnecto
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Mobile apps
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
        Same login as the web app. Field dashboards, devices, and alarms on your phone.
        Pick your platform — one tap install where Apple and Google allow it.
      </p>

      <div className="mt-12 space-y-6">
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-semibold text-foreground tracking-tight">
            iPhone — App Store
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            iOS installs only through the Apple App Store (or TestFlight for testers).
            There is no public IPA download link like Android.
          </p>
          {MOBILE_IOS_APP_STORE_LIVE ? (
            <a
              href={MOBILE_IOS_APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition"
            >
              Get Autoconnecto on the App Store
            </a>
          ) : (
            <div className="mt-5 space-y-3">
              <p className="text-sm text-amber-200/90 leading-relaxed">
                App Store listing is the install path. When Apple publishes the app, this
                button becomes the live Store link. Until then, ask{' '}
                <a className="underline" href={`mailto:${FOUNDER_EMAIL}`}>
                  {FOUNDER_EMAIL}
                </a>{' '}
                for TestFlight access if you are a pilot tester.
              </p>
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-semibold text-muted-foreground cursor-not-allowed">
                App Store — listing in progress
              </span>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-semibold text-foreground tracking-tight">
            Android — APK
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Download the current Autoconnecto APK (v{MOBILE_APP_VERSION}) from GitHub
            Releases. Same production API as the web app.
          </p>
          <a
            href={MOBILE_APP_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition"
          >
            Download Android APK v{MOBILE_APP_VERSION}
          </a>
          <p className="mt-3 text-sm text-muted-foreground">
            <a
              href={MOBILE_APP_RELEASES_URL}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Release notes
            </a>
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        <Link href="/compare" className="text-primary hover:underline">
          Compare
        </Link>
        {' · '}
        <Link href="/about" className="text-primary hover:underline">
          About
        </Link>
        {' · '}
        <a
          href="https://docs.autoconnecto.in/mobile/"
          className="text-primary hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mobile docs
        </a>
      </p>
    </div>
  );
}
