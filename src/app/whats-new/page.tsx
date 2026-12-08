import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { canonicalUrl } from '@/lib/canonicalUrl';
import { MOBILE_APP_DOWNLOAD_URL, MOBILE_APP_VERSION } from '@/config/links';

const baseUrl = siteOrigin();
const title = "What's new — Autoconnecto";
const description =
  'Platform release notes for Autoconnecto: what changed in each version for hosted and on-prem customers.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl('/whats-new') },
  ...shareMeta(baseUrl, '/whats-new', title, description),
};

export default function WhatsNewPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Header />
      <article className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <p className="text-sm text-muted-foreground mb-3">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          {' · '}
          What&apos;s new
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          What&apos;s new
        </h1>
        <p className="text-muted-foreground mb-10 leading-relaxed">
          Plain-language notes for each Platform release. In the app, click{' '}
          <strong className="text-foreground">Platform vX.Y.Z</strong> in the
          sidebar for the same page. Full docs:{' '}
          <a
            className="text-sky-400 underline"
            href="https://docs.autoconnecto.in/about/whats-new.html"
            target="_blank"
            rel="noreferrer"
          >
            docs.autoconnecto.in/about/whats-new
          </a>
          .
        </p>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 8 Dec 2026 — HMI ops widgets + 100+ library
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Add Widget includes Knob Control, Ops Clock, Key-Value Card, and Hour
            Meter. Public claim is{" "}
            <strong className="text-foreground">100+ widgets</strong> (was 80+).
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Public site — 8 Dec 2026 — iPhone TestFlight install
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            One hub for phones:{' '}
            <Link href="/mobile" className="text-sky-400 underline">
              /mobile
            </Link>
            . iPhone installs via{' '}
            <strong className="text-foreground">TestFlight</strong> now
            (request access until the public link is live; App Store when Apple
            publishes); Android from the public APK. No public IPA download.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Public site — 8 Dec 2026 — crawlable capabilities
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Homepage and docs list high-value capabilities in plain HTML headings:
            SCADA Design Board, JavaScript Script &amp; REST Webhook nodes, Edge
            Console UI, 1-hour DP/s gating, Android app, Plant OEE. New pages:{' '}
            <Link href="/about" className="text-sky-400 underline">
              About
            </Link>
            ,{' '}
            <Link href="/compare" className="text-sky-400 underline">
              Compare
            </Link>
            ,{' '}
            <Link href="/case-studies" className="text-sky-400 underline">
              case studies
            </Link>
            ,{' '}
            <Link
              href="/plant-oee-factory-automation"
              className="text-sky-400 underline"
            >
              Plant OEE / factory automation
            </Link>
            .
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Five anonymized fleet case studies totalling{' '}
            <strong className="text-foreground">5,000 devices</strong> (Modbus
            gateways, direct MQTT, LoRaWAN, Plant OEE with Edge). Numbers
            founder-approved 8 Dec 2026.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.16 — 6 Dec 2026 — Edge Console
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Autoconnecto Edge v0.2.0</strong>{' '}
            adds an Edge Console on the site box: queue depth, local alarms,
            uplink status, and devices. Same store-and-forward path when WAN
            drops.{' '}
            <a className="text-sky-400 underline" href="/edge-offline-gateway">
              Edge offline gateway
            </a>
            .
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.16 — 4 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Getting started</strong> keeps
            the hosted path and now links clearly to the{' '}
            <a
              className="text-sky-400 underline"
              href="https://licences.autoconnecto.in"
              target="_blank"
              rel="noreferrer"
            >
              Licence Portal
            </a>{' '}
            for on-prem (your servers): account → licence → download → install →
            Connected heartbeat.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Licence portal:</strong> the
            landing page shows the on-prem plan catalogue (and Latest package
            version) before sign-in. API failures show a clear error with Retry.
            Signed-in Download uses the authenticated path only; the Latest
            label is the published Release version.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.15 — 4 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Getting started</strong> after
            Free signup follows Solutions Use first (same order as the Help
            Wizard), then connectivity, optional profile alarm, dashboard. Free
            and Lite see a short Billing note (INR / USD).
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">On-prem downloads</strong> from
            the licence portal work while signed in (private Release assets).
            The on-prem License page shows portal status and last OK time.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">CoAPS:</strong> Check
            connectivity lists DTLS 1.3 on UDP 5684 (preferred) and DTLS 1.2
            CCM_8 on UDP 5686 when that companion is enabled — same PSK for
            both.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.14 — 4 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Pay in USD or INR.</strong>{" "}
            Pricing and Billing show both currencies. India pays INR (GST at
            checkout). Outside India, checkout uses fixed USD catalogue prices
            (not live FX of rupees). Billing defaults to USD for non-India
            browsers; toggle anytime. Licence portal accepts the same currency
            preference.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.13 — 3 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              Offline checkout clarity on Billing.
            </strong>{" "}
            Scale On-Prem yearly (and any period without online checkout) shows
            Not available online, Offline checkout tag, and arrange-offline list
            price — Upgrade no longer looks buyable then fails.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.12 — 3 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              Lite ₹999 + Maker 8 DP/s.
            </strong>{" "}
            New hosted Lite (4 DP/s, 50 devices) between Free and Maker. Maker
            sustained rate is now 8 DP/s. Pricing also shows ≈ DP/mo at steady
            24/7 next to DP/s (translation only — the cap stays the 1-hour
            average; short bursts OK; +2 DP/s packs for more sustained rate on
            Maker–Business). Marketing and docs also call out{" "}
            <strong className="text-foreground">Android lock-screen push</strong>{" "}
            (FCM — no per-alert SMS fee) next to email and Telegram. New page:{" "}
            <Link href="/why-autoconnecto" className="text-sky-400 underline">
              Why Autoconnecto
            </Link>
            .
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.11 — 3 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              On-prem images + Connected licence only.
            </strong>{" "}
            Release packages ship Docker images (no product source). Plants
            activate a Connected key with outbound HTTPS to the Licence Portal;
            heartbeat about every 15 minutes, 72-hour grace, then management
            locked to trial caps. Offline keys are not accepted.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.10 — 3 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              Detach decommissioned devices without restore.
            </strong>{" "}
            Clear a decommissioned device from a SITE without restoring it —
            history stays, token stays revoked. Asset delete warnings name the
            blocking devices.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.9 — 3 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              Site numbers for customers + clearer asset delete + PA health.
            </strong>{" "}
            Scoped SITE users see Asset calculated fields when the dashboard is
            assigned. Decommissioned attachments stay visible until Detach.
            Platform Admin Overall ERROR is reserved for Postgres/Redis/MQTT;
            surface probe issues are DEGRADED with counts labeled platform-wide.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.8 — 2 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              Multi-customer polish + owner tools.
            </strong>{" "}
            SITE-as-Customer checklist and Attach to customer; Owner filters on
            Devices/Alarms/Home; Dashboards → Assign to users. Platform Admin
            gains commercial mix, Users directory, and hidden Admin Free plan
            twins (same caps, no Dodo). Rule Engines: Duplicate shipped
            Examples from New; Mine/Examples filter; clearer blank/dual-alarm
            tips. Site numbers refresh on new readings after Save.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.7 — 2 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Simpler first hour + audit fixes.</strong>{" "}
            Home treats an empty plant honestly; capacity counts exclude
            decommissioned devices. Asset deep-links refresh correctly. Deleted
            report names stay in the audit log. Site numbers refresh when meters
            send new readings (and on Save). Getting started prefers
            Solutions → Use. Energy, Climate, and Cooling Tower have first-hour
            connect recipes.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.6 — 2 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Clearer plan caps.</strong> Home
            and Billing show the effective device and retention limits for the
            workspace, and explain when they differ from the public catalogue
            Free card. New Data Generators default to the plan minimum interval.
            KPI cards no longer show Live for a deleted device&apos;s last value.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.5 — 2 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Check connectivity.</strong>{' '}
            HTTP copy uses the real API host on cloud, not a Development :3000
            address. First load is gzip-compressed. Deleting a device clears its
            active alarms. Home and Billing share one plan label; hosted License
            points to Billing. Phone titles no longer break mid-word.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.4 — 1 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Simpler passwords.</strong>{' '}
            Account passwords only need 8 or more characters — no forced
            uppercase, numbers, or symbols. Browser password managers work
            without fighting the form.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.3 — 1 Dec 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">CoAPS for devices.</strong>{' '}
            Check connectivity shows encrypted CoAP on UDP 5684 (DTLS PSK) with
            Reveal / Rotate, plus a clearer warning on plain CoAP 5683.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.0 — 28 Nov 2026
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Commercial milestone: hosted and on-prem share one Platform version.
            From here, every customer-visible change updates this page and the
            in-app docs What&apos;s new in the same ship.
          </p>
          <h3 className="text-base font-medium text-foreground">Pricing</h3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
            <li>
              Hosted: Free, Lite, Maker, Startup, SME, Business, Enterprise (INR).
            </li>
            <li>
              On-prem: Startup / SME / Business / Scale / Enterprise On-Prem and
              Forever licence — buy at{' '}
              <a
                className="text-sky-400 underline"
                href="https://licences.autoconnecto.in"
                target="_blank"
                rel="noreferrer"
              >
                licences.autoconnecto.in
              </a>
              .
            </li>
          </ul>
          <h3 className="text-base font-medium text-foreground">
            On-prem packages
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
            <li>
              <strong className="text-foreground">Latest</strong> while the
              update year is open;{' '}
              <strong className="text-foreground">My version</strong> (entitled
              GitHub Release) after it ends for reinstall or a move.
            </li>
            <li>
              Right to run continues after the update year; newer packages need
              AMC.
            </li>
          </ul>
          <h3 className="text-base font-medium text-foreground">
            Tablet, sign-in, mobile
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
            <li>
              Tablet dashboards: compact widgets share a row; phone stays one
              column.
            </li>
            <li>
              Remember me on web and Android. Android APK v{MOBILE_APP_VERSION}:{' '}
              <a
                className="text-sky-400 underline"
                href={MOBILE_APP_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
              >
                download
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 1.9.22 — 28 Nov 2026
          </h2>
          <h3 className="text-base font-medium text-foreground">
            Tablet dashboards
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
            <li>
              On a tablet, compact widgets (gauges, LEDs, counts, switches)
              share a row when there is room.
            </li>
            <li>
              Charts, maps, tables, alarm lists, and SCADA stay full width.
            </li>
            <li>
              Wider tablets get more columns automatically. Phone stays one
              column — use Visible on mobile and Position on mobile for a short
              ops strip.
            </li>
          </ul>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 1.9.21 — 28 Nov 2026
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
            <li>
              <strong className="text-foreground">Remember me</strong> on web
              and Android — stay signed in until Sign out.
            </li>
            <li>
              Push tap on Android opens that alarm. Users escalation All steps /
              Critical only.
            </li>
            <li>
              Android APK v{MOBILE_APP_VERSION}:{' '}
              <a
                className="text-sky-400 underline"
                href={MOBILE_APP_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
              >
                download
              </a>
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-secondary/30 p-5 space-y-3">
          <h2 className="text-lg font-semibold text-foreground">
            On-prem packages
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Licence buyers install from{' '}
            <a
              className="text-sky-400 underline"
              href="https://licences.autoconnecto.in"
              target="_blank"
              rel="noreferrer"
            >
              licences.autoconnecto.in
            </a>{' '}
            → Install. The portal offers{' '}
            <strong className="text-foreground">Latest</strong> (updates open)
            and <strong className="text-foreground">My version</strong>{' '}
            (entitled GitHub Release). Install steps ship inside the package (
            <code className="text-foreground">GUIDE.md</code> +{' '}
            <code className="text-foreground">scripts/install.sh</code>).
            Customer path:{' '}
            <a
              className="text-sky-400 underline"
              href="https://docs.autoconnecto.in/guide/on-prem-licence.html"
              target="_blank"
              rel="noreferrer"
            >
              On-prem licence guide
            </a>
            .
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}
