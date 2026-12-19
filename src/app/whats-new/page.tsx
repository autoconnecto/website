import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { shareMeta } from '@/lib/shareMeta';
import { siteOrigin } from '@/lib/siteOrigin';
import { MOBILE_APP_DOWNLOAD_URL, MOBILE_APP_VERSION } from '@/config/links';

const baseUrl = siteOrigin();
const title = "What's new — Autoconnecto";
const description =
  'Platform release notes for Autoconnecto: what changed in each version for hosted and on-prem customers.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/whats-new` },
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
            Platform — 19 Dec 2026 — Licence Portal on the public sitemap —
            Platform 2.0.36
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Search engines can now find the{' '}
            <Link href="/licences" className="text-sky-400 underline">
              Licence Portal
            </Link>{' '}
            from the public sitemap. Pilot Kits and the Licence Portal are also
            listed in the site AI indexes.{' '}
            <a
              className="text-sky-400 underline"
              href="https://docs.autoconnecto.in/about/whats-new.html"
              target="_blank"
              rel="noreferrer"
            >
              Docs What’s new
            </a>
            .
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 19 Dec 2026 — Pilot Kits + 30-Day Free Trial — Platform
            2.0.35
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Factory ROI homepage and{' '}
            <Link href="/pilot-kits" className="text-sky-400 underline">
              Turnkey Pilot Kits
            </Link>
            . Hosted Free is labeled 30-Day Free Trial (same 25-device / 2 DP/s
            limits): 30 days full access, then read-only Days 31–45, then purge
            on Day 46. Paid, on-prem, demo, and exempt workspaces are not
            expired this way.{' '}
            <a
              className="text-sky-400 underline"
              href="https://docs.autoconnecto.in/about/whats-new.html"
              target="_blank"
              rel="noreferrer"
            >
              Docs What’s new
            </a>
            .
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 18 Dec 2026 — BI connectors guide + claim corrections —
            Platform 2.0.34
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            New docs guide for BI and external connectors (Power BI / Grafana
            REST pull, Reports CSV, Analytics CSV, outbound webhooks). Public
            site widget claim is 100+. Licence portal sign-in adds Connected
            heartbeat / Forever vs AMC / pricing reassurance. Docs home adds
            Analytics &amp; SPC. App login shell Open Graph tags for previews.{' '}
            <a
              className="text-sky-400 underline"
              href="https://docs.autoconnecto.in/guide/bi-and-external-connectors.html"
              target="_blank"
              rel="noreferrer"
            >
              BI and external connectors
            </a>
            .
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 18 Dec 2026 — APK pin + Admin catalogue sync — Platform
            2.0.33
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Android APK v{MOBILE_APP_VERSION} matches the login screen version
            and tag-pinned downloads on the hub, app, and docs nav. Platform
            Admin Plans stays the catalogue source of truth: saves update
            /api/plans and publish www plans.json + docs pricing. Pricing
            re-reads live plans.json.{' '}
            <a
              className="text-sky-400 underline"
              href={MOBILE_APP_DOWNLOAD_URL}
              target="_blank"
              rel="noreferrer"
            >
              Download APK
            </a>
            .
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 18 Dec 2026 — Android APK v2.0.2 — Platform 2.0.32
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Android APK v2.0.2 added the claim → first-reading commissioning
            checklist on Devices (login label was still v2.0.1 — fixed in
            2.0.33 / APK v2.0.3).
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 18 Dec 2026 — Practical Modbus + diagnostics — Platform
            2.0.31
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Modbus child setup can apply XY-MD02 and AVH-14-M1 (core) presets,
            including Multispan float32_cdab. Device Overview shows board health
            keys when the firmware publishes them. Docs add Practical
            integrations and Device diagnostics; mobile claim shows a short
            commissioning checklist to the first reading. Profile and
            rule-engine Export/Import refuse the wrong JSON kind, with a Copy
            profiles checklist for SI/OEM. SDK 1.8.12 adds portable OTA SHA-256
            for Arduino-ESP32 4.0 and ESP-IDF examples under extras/esp-idf/.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            SDK / docs — 18 Dec 2026 — Examples aligned to Platform 2.0 (SDK
            1.8.10)
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            SDK 1.8.10 maps examples to Platform 2.0: CoAPS telemetry,
            ClimateFleet / EnergyFleet MQTT key sketches, on-prem AMQP helper,
            Edge LAN MQTT note, pick-by-job index, and deprecates the legacy
            plain HTTP claim sketch.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 17 Dec 2026 — Ask the guide wait caution — Platform
            2.0.30
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Documentation → Ask the guide now cautions that answers run on a
            local server model and may take up to a minute. While it runs you
            see Working — please wait (do not refresh). A slow answer is less
            likely to show as unavailable.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 15 Dec 2026 — Analytics waves 6–8 — Platform 2.0.30
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Analytics adds BI builders (histogram, box plot, multi-metric
            compare, saved chart layouts) and trained hourly-seasonal baselines,
            plus dashboard widgets for distribution and baseline scores.
            Calculated fields reprocess up to 30 days, with scheduled jobs and
            unit helpers to_c / to_f / scale. Phase C Analytics packs are
            software-validated on the shared hub path (hardware bench still
            pending).
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 15 Dec 2026 — Analytics waves 2–5 + dashboard widgets —
            Platform 2.0.29
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Add Analytics widgets on any dashboard (Fleet risk ranking, SPC
            Nelson flags, Analytics forecast). Saved checks get folders; Metrics
            &amp; reports adds tenant metrics and scheduled emails. Full Nelson
            1–8, forecast residuals/accuracy, calculated-field reprocess, richer
            CSV export. More Analytics packs software-validated. Qwen stays 3B;
            Nest still owns numbers.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 15 Dec 2026 — Analytics depth + Qwen 3B — Platform 2.0.28
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Fleet risk adds max excursion; Fleet check runs SPC Nelson flags
            (rules 1, 2, 5) and a calendar-day heatmap mode. Predictive shows
            forecast-engine ready status. Calculated fields gain log/exp/sign/hypot.
            Local Ask/guide model is Qwen2.5-3B (telemetry numbers still Nest-only).
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 15 Dec 2026 — Analytics Predictive + Ask intent — Platform
            2.0.27
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Predictive charts use the StatsForecast worker when healthy.
            Analytics Ask can refine missing device type or reading via local
            Qwen; numbers still come only from stored telemetry. Docs Ask the
            guide is unchanged.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform + public site — 15 Dec 2026 — Plan catalogue Admin + quote-only
            display — Platform 2.0.26
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Platform Admin can edit plan INR/USD catalogue fields and the
            quote-only flag. Quote-only tiers show <strong>Quote only</strong> on
            Pricing and in-app Upgrade (plan limits still visible); reference
            amounts in Admin are internal only. Business On-Prem list prices
            unchanged; marketing <code className="text-sm">plans.json</code>{' '}
            is rebuilt from the API on release.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform + public site — 12 Dec 2026 — Plans clarity + Login-as smoke —
            Platform 2.0.25
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Business On-Prem shows list prices again. Licence Portal Pay stays
            Startup/SME; Business+ is Request quote. Enterprise stays quote-only.
            Only Scale On-Prem yearly is offline for the payment-provider cart
            limit. Login-as sessions stay signed in. Demo-smoke headless checks
            run on AIC (Pass/Fail, not silent Skip).
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform + public site — 12 Dec 2026 — Commercial corrections — Platform 2.0.24
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Free daily stored-key cap is 172,800 (custom Free caps unchanged).
            Lite does not offer Insight. Business On-Prem keeps published list
            prices; Licence Portal Pay stays Startup/SME self-serve (Business+ =
            Request quote). Enterprise remains quote-only with no list price.
            Scale On-Prem yearly stays offline for the payment-provider cart
            limit. Mobile hub and Android APK stay on the tag-pinned v2.0.1
            download.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 11 Dec 2026 — Platform Admin surface checks — Platform 2.0.23
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Platform Admin Surfaces checks the app, docs, and marketing site on
            this same server. The app sidebar shows Platform v2.0.23, matching
            the API.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 10 Dec 2026 — Owner CoAP + on-prem My version — Platform 2.0.23
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Tenant owners can change plain CoAP allow/refuse. Licence Portal{" "}
            <strong className="text-foreground">My version</strong> download
            no longer fails when the stamped package tag is ahead of the
            published GitHub Release — it uses the published Latest package.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 10 Dec 2026 — Samples do not use plan quotas — Platform 2.0.22
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Shipped <strong className="text-foreground">Example:</strong> rule
            engines, Solution Sample devices/generators/sites, catalog boards,
            and demo Login-as users no longer count toward plan capacity on
            Home or when you create plant resources. Devices and dashboards
            already excluded samples; the same rule now holds for Rule chains,
            assets, and users.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform + public site — 10 Dec 2026 — UX audit fixes — Platform 2.0.21
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Check connectivity keeps the device token masked in URLs and sample
            commands until you tap Show (Copy still pastes the full secret).
            Android APK download links are tag-pinned to the labeled version so
            a newer GitHub &quot;latest&quot; cannot 404 them. Homepage scale
            copy matches the catalogue (Free 25 devices → Enterprise 5,000+).
            The licence portal shows the public on-prem catalogue and Latest
            package while signed out. An empty dashboard has a primary{" "}
            <strong className="text-foreground">Add Widget</strong> control.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform + public site — 10 Dec 2026 — Stronger Terms acceptance
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Signup requires Terms, Privacy,{" "}
            <strong className="text-foreground">No Refunds &amp; Cancellation</strong>
            , and consent that Autoconnecto may message you (email, SMS,
            WhatsApp, push, or other channels) for account, security, billing,
            support, and service notices. Optional alarm email stays a separate
            preference. Legal disputes are under Indian law in the courts at{" "}
            <strong className="text-foreground">Jaipur, Rajasthan</strong>. No
            money-back refund after payment — see{" "}
            <Link href="/refund" className="text-sky-400 underline">
              /refund
            </Link>
            . Dodo live brand policy URLs are set; checkout requires acceptance.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform + Android — 10 Dec 2026 — Push reliability + alarm details
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Android alarm push: more reliable phone registration and sign-out
            deregister; a notification tap opens{" "}
            <strong className="text-foreground">alarm details</strong> (with
            Back), not only a list highlight. Notification log notes partial
            multi-phone FCM results; dead tokens pruned only when FCM proves the
            registration is gone. Platform FCM path retries transient errors.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform — 10 Dec 2026 — Post-signup activation mail
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            After you finish signup workspace setup, Autoconnecto sends one
            mail: open Getting started, then pick ESP32 MQTT or Modbus via
            DR154 for a first reading. Platform mail (Zoho primary). Does not
            replace alarm/report mail from Tenant Settings.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Public site + docs — 9 Dec 2026 — FAQ expanded (50+)
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The public{" "}
            <a className="text-sky-400 underline" href="/faq">
              FAQ
            </a>{" "}
            and docs FAQ now hold{" "}
            <strong className="text-foreground">50+</strong> genuine answers:
            plant buyers, pricing, getting started, connectivity, dashboards and
            alarms, edge and on-prem, export, support. No competitor product names.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Public site + docs — 9 Dec 2026 — Plant buyers strip + FAQ
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Home and Product open with{" "}
            <strong className="text-foreground">For plant buyers</strong>: lab-proven
            Modbus, on-prem licences, INR DP/s pricing. Public{" "}
            <a className="text-sky-400 underline" href="/faq">
              FAQ
            </a>{" "}
            (docs FAQ matches).
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Public site + docs — 8 Dec 2026 — Lab-proven Modbus stacks named
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            EnergyFleet and ClimateFleet now name the stacks we ran in the lab:{" "}
            <strong className="text-foreground">Multispan AVH-14-M1 + USR DR154</strong>{" "}
            (energy) and{" "}
            <strong className="text-foreground">XY-MD02 + DR154</strong> (climate).
            Compatible hardware leads with those three SKUs. Bench vs pending
            detail stays on docs Validation status.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Public site + docs — 8 Dec 2026 — DP/s and burst transparency
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Every plan card and comparison table now shows{" "}
            <strong className="text-foreground">burst</strong> (max points in one
            second) next to sustained{" "}
            <strong className="text-foreground">DP/s</strong>. Pricing includes a{" "}
            <a className="text-sky-400 underline" href="/pricing#dps-calculator">
              DP/s calculator
            </a>{" "}
            and a Free worked example. Billing and Home in the app show the same
            two meters for your workspace.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Platform 2.0.17 — 8 Dec 2026 — Plan catalogue cleanup + DP/s gating
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Legacy uppercase plans are retired; those tenants move to current hosted{" "}
            <strong className="text-foreground">free</strong>. Current catalogue
            (including Admin Free twins) gates on sustained{" "}
            <strong className="text-foreground">DP/s</strong>, not a minimum send
            interval. Platform Admin can set attach{" "}
            <strong className="text-foreground">Duration (days)</strong> when
            creating or editing a tenant.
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
