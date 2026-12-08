import Link from 'next/link';
import {
  FOUNDER_EMAIL,
  MOBILE_APP_DOWNLOAD_URL,
  MOBILE_APP_RELEASES_URL,
  MOBILE_APP_VERSION,
  MOBILE_IOS_APP_STORE_LIVE,
  MOBILE_IOS_APP_STORE_URL,
  MOBILE_IOS_TESTFLIGHT_LIVE,
  MOBILE_IOS_TESTFLIGHT_REQUEST_MAILTO,
  MOBILE_IOS_TESTFLIGHT_URL,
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
        Apple does not allow a public IPA download like Android — iPhone uses TestFlight
        now, then the App Store when the listing is live.
      </p>

      <div className="mt-12 space-y-6">
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-semibold text-foreground tracking-tight">
            iPhone — TestFlight (App Store next)
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Install Autoconnecto through Apple&apos;s TestFlight app. Same production login
            as the web console. When Apple publishes the Store listing, this page switches
            to the App Store button.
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
          ) : MOBILE_IOS_TESTFLIGHT_LIVE ? (
            <div className="mt-5 space-y-3">
              <a
                href={MOBILE_IOS_TESTFLIGHT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition"
              >
                Get Autoconnecto on TestFlight
              </a>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Opens Apple TestFlight. Install TestFlight from the App Store first if
                you do not have it, then open the Autoconnecto build.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <a
                href={MOBILE_IOS_TESTFLIGHT_REQUEST_MAILTO}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition"
              >
                Request iPhone access (TestFlight)
              </a>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Email{' '}
                <a className="underline text-primary" href={`mailto:${FOUNDER_EMAIL}`}>
                  {FOUNDER_EMAIL}
                </a>{' '}
                with your Apple ID email. You get a TestFlight invite. App Store listing
                is in progress — no public IPA download.
              </p>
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
