'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  API_URL,
  DOCS_PRICING_URL,
  FOUNDER_EMAIL,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from '@/config/links';
import {
  formatPortalFetchError,
  pickEntitledPackageDownload,
  pickLatestPackageDownload,
  resolveAnonymousCatalogLoad,
} from '@/lib/licencePortalUi';
import {
  detectDefaultCurrency,
  type BillingCurrency,
} from '@/lib/usdPrices';

const SUPPORT_PHONE_DISPLAY = '+91 92121 00555';

type Session = {
  accessToken: string;
  email: string;
  companyName: string;
  accountId: string;
};

type CataloguePlan = {
  planId: string;
  displayName: string;
  description?: string | null;
  priceMonthlyInr?: number | null;
  priceYearlyInr?: number | null;
  priceOnetimeInr?: number | null;
  dpsIncluded?: number | null;
  deviceLimit?: number | null;
  licenceNodes?: number | null;
  quoteOnly: boolean;
  selfServe: boolean;
  checkoutMonthly: boolean;
  checkoutYearly: boolean;
};

type LicenceRow = {
  licenceId: string;
  companyName: string;
  planCode: string;
  mode: string;
  dpsIncluded: number;
  deviceLimit: number;
  productionSlots: number;
  activeInstances: number;
  updatesUntil: string;
  updatesOpen?: boolean;
  entitledPackageVersion?: string | null;
  status: string;
};

type InstanceRow = {
  instance_id: string;
  hostname: string | null;
  machine_id: string | null;
  status: string;
  last_seen_at: string;
  activated_at: string;
};

type InstallAssets = {
  channel?: string;
  packageVersion?: string | null;
  docsUrl: string;
  packageUrl: string | null;
  scriptUrl: string | null;
  installCommand: string;
  activateNote: string;
  updatesOpen?: boolean;
  latestPackageUrl?: string | null;
  latestPackageDownloadPath?: string | null;
  entitledPackageVersion?: string | null;
  entitledPackageUrl?: string | null;
  entitledPackageDownloadPath?: string | null;
  downloadRequiresAuth?: boolean;
};

const TOKEN_KEY = 'autoconnecto_licence_portal_token';
const apiBase = (process.env.NEXT_PUBLIC_API_URL || API_URL).replace(/\/+$/, '');

function when(value?: string | null) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
}

function inr(n?: number | null) {
  if (n == null || !Number.isFinite(Number(n))) return null;
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

export default function LicencesPortalPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [session, setSession] = useState<Session | null>(null);
  const [catalog, setCatalog] = useState<CataloguePlan[]>([]);
  const [install, setInstall] = useState<InstallAssets | null>(null);
  const [licenceInstall, setLicenceInstall] = useState<InstallAssets | null>(
    null
  );
  const [licences, setLicences] = useState<LicenceRow[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [instances, setInstances] = useState<InstanceRow[]>([]);
  const [secret, setSecret] = useState('');
  const [planId, setPlanId] = useState('startup_onprem');
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [billingCurrency, setBillingCurrency] =
    useState<BillingCurrency>('INR');
  const [quoteMessage, setQuoteMessage] = useState('');
  const [banner, setBanner] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogOk, setCatalogOk] = useState(false);
  const [awaitingPay, setAwaitingPay] = useState(false);

  const selected = useMemo(
    () => licences.find((l) => l.licenceId === selectedId) || null,
    [licences, selectedId]
  );
  const selectedPlan = useMemo(
    () => catalog.find((p) => p.planId === planId) || null,
    [catalog, planId]
  );

  useEffect(() => {
    setBillingCurrency(detectDefaultCurrency());
    try {
      const raw = localStorage.getItem(TOKEN_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Session;
      if (parsed?.accessToken) setSession(parsed);
    } catch {
      /* ignore */
    }
    const params = new URLSearchParams(window.location.search);
    const qpPlan = params.get('planId');
    const qpPeriod = params.get('period');
    const qpCurrency = params.get('currency');
    const checkout = params.get('checkout');
    if (qpPlan) setPlanId(qpPlan.toLowerCase());
    if (qpPeriod === 'yearly' || qpPeriod === 'monthly') setPeriod(qpPeriod);
    if (qpCurrency === 'USD' || qpCurrency === 'INR') {
      setBillingCurrency(qpCurrency);
    }
    if (checkout === 'success') {
      setAwaitingPay(true);
      setBanner(
        'Payment received — confirming your licence. This usually takes a few seconds.'
      );
    } else if (checkout === 'cancelled') {
      setBanner('Checkout cancelled. Your account was not charged.');
    }
  }, []);

  useEffect(() => {
    void loadPublicCatalog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!session?.accessToken) return;
    void loadPublicCatalog();
    void loadLicences(session.accessToken);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.accessToken]);

  // After Dodo return: reconcile once, then poll until ACTIVE (webhook lag backup).
  useEffect(() => {
    if (!awaitingPay || !session?.accessToken) return;
    let cancelled = false;
    let tries = 0;
    const params =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search)
        : null;
    const paymentId = params?.get('payment_id') || undefined;
    const subscriptionId = params?.get('subscription_id') || undefined;

    const markReady = (licenceId: string) => {
      setSelectedId(licenceId);
      setAwaitingPay(false);
      setBanner(
        'Licence is ready. Reveal the key, download Latest, install on your server, then paste the key under Account → License. Use this same email as the plant owner at install.'
      );
      if (typeof window !== 'undefined') {
        const u = new URL(window.location.href);
        u.searchParams.delete('checkout');
        u.searchParams.delete('payment_id');
        u.searchParams.delete('subscription_id');
        u.searchParams.delete('status');
        window.history.replaceState({}, '', u.pathname + u.search);
      }
    };

    const tick = async () => {
      tries += 1;
      try {
        if (tries === 1 || tries === 4) {
          await api('/api/licence-portal/reconcile-checkouts', {
            method: 'POST',
            token: session.accessToken,
            body: { paymentId, subscriptionId },
          }).catch(() => null);
        }
        const rows = await api<LicenceRow[]>('/api/licence-portal/licences', {
          token: session.accessToken,
        });
        if (cancelled) return;
        setLicences(rows);
        const active = rows.find(
          (r) => String(r.status).toUpperCase() === 'ACTIVE'
        );
        if (active) {
          markReady(active.licenceId);
          return;
        }
      } catch {
        /* keep polling */
      }
      if (!cancelled && tries < 40) {
        window.setTimeout(() => void tick(), 3000);
      } else if (!cancelled) {
        setAwaitingPay(false);
        setBanner(
          'Still confirming payment. Refresh in a minute, or contact support if the licence does not appear.'
        );
      }
    };
    void tick();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [awaitingPay, session?.accessToken]);

  useEffect(() => {
    if (!session?.accessToken || !selectedId) return;
    void loadInstances(selectedId, session.accessToken);
    void loadLicenceInstall(selectedId, session.accessToken);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, session?.accessToken]);

  function qpHasPlan() {
    if (typeof window === 'undefined') return false;
    return Boolean(new URLSearchParams(window.location.search).get('planId'));
  }

  async function api<T>(
    path: string,
    opts: { method?: string; body?: unknown; token?: string } = {}
  ): Promise<T> {
    let res: Response;
    try {
      res = await fetch(`${apiBase}${path}`, {
        method: opts.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
        },
        body: opts.body ? JSON.stringify(opts.body) : undefined,
      });
    } catch (err) {
      throw new Error(formatPortalFetchError(err, apiBase));
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg =
        typeof data?.message === 'string'
          ? data.message
          : Array.isArray(data?.message)
            ? data.message.join(', ')
            : `Request failed (${res.status})`;
      throw new Error(msg);
    }
    return data as T;
  }

  /** Private GitHub Releases: portal returns a short-lived URL; browser navigates there. */
  async function downloadViaPortal(downloadPath: string, token: string) {
    const data = await api<{ url: string }>(downloadPath, { token });
    if (!data?.url) throw new Error('Download URL missing');
    window.location.href = data.url;
  }

  async function loadPublicCatalog() {
    setCatalogLoading(true);
    try {
      const [c, a] = await Promise.all([
        api<CataloguePlan[]>('/api/licence-portal/catalog'),
        api<InstallAssets>('/api/licence-portal/install-assets'),
      ]);
      const view = resolveAnonymousCatalogLoad({
        apiBase,
        catalog: c,
        install: a,
      });
      setCatalog(view.catalog as CataloguePlan[]);
      setInstall((view.install as InstallAssets | null) || null);
      setCatalogOk(view.catalogOk);
      setError(view.error);
      if (view.catalogOk && view.catalog[0] && !qpHasPlan()) {
        const startup = view.catalog.find((p) => p.planId === 'startup_onprem');
        setPlanId(startup?.planId || view.catalog[0].planId);
      }
    } catch (err: any) {
      const view = resolveAnonymousCatalogLoad({
        apiBase,
        fetchError: err,
      });
      setCatalogOk(view.catalogOk);
      setCatalog(view.catalog as CataloguePlan[]);
      setInstall(null);
      setError(view.error);
    } finally {
      setCatalogLoading(false);
    }
  }

  async function loadLicences(token: string) {
    setBusy(true);
    setError('');
    try {
      const rows = await api<LicenceRow[]>('/api/licence-portal/licences', {
        token,
      });
      setLicences(rows);
      if (rows[0] && !selectedId) setSelectedId(rows[0].licenceId);
    } catch (err: any) {
      setError(err?.message || 'Could not load licences');
      if (/session|unauthorized|sign in/i.test(String(err?.message || ''))) {
        logout();
      }
    } finally {
      setBusy(false);
    }
  }

  async function loadInstances(licenceId: string, token: string) {
    setBusy(true);
    setError('');
    setSecret('');
    try {
      const rows = await api<InstanceRow[]>(
        `/api/licence-portal/licences/${licenceId}/instances`,
        { token }
      );
      setInstances(rows);
    } catch (err: any) {
      setError(err?.message || 'Could not load instances');
    } finally {
      setBusy(false);
    }
  }

  async function loadLicenceInstall(licenceId: string, token: string) {
    try {
      const data = await api<InstallAssets>(
        `/api/licence-portal/licences/${licenceId}/install-assets`,
        { token }
      );
      setLicenceInstall(data);
    } catch (err: any) {
      setLicenceInstall(null);
      setError(
        formatPortalFetchError(
          err,
          apiBase
        ) || 'Could not load install links for this licence'
      );
    }
  }

  async function onAuth(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data =
        authMode === 'register'
          ? await api<Session>('/api/licence-portal/register', {
              method: 'POST',
              body: { email, password, companyName },
            })
          : await api<Session>('/api/licence-portal/login', {
              method: 'POST',
              body: { email, password },
            });
      localStorage.setItem(TOKEN_KEY, JSON.stringify(data));
      setSession(data);
      setBanner(
        authMode === 'register'
          ? 'Account created. Choose Startup or SME On-Prem, pay with Card or UPI, then install on your servers.'
          : ''
      );
      await loadPublicCatalog();
    } catch (err: any) {
      setError(formatPortalFetchError(err, apiBase) || 'Authentication failed');
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setSession(null);
    setLicences([]);
    setInstances([]);
    setLicenceInstall(null);
    setSelectedId('');
    setSecret('');
  }

  async function buyOrQuote() {
    if (!session?.accessToken || !selectedPlan) return;
    setBusy(true);
    setError('');
    setBanner('');
    try {
      if (selectedPlan.selfServe) {
        const canPeriod =
          period === 'yearly'
            ? selectedPlan.checkoutYearly
            : selectedPlan.checkoutMonthly;
        if (!canPeriod) {
          throw new Error(
            period === 'yearly'
              ? `Yearly for this plan is not available online. Use Monthly, or contact ${SUPPORT_PHONE_DISPLAY} / ${FOUNDER_EMAIL} (${DOCS_PRICING_URL}).`
              : `Monthly for this plan is not available online. Contact ${SUPPORT_PHONE_DISPLAY} / ${FOUNDER_EMAIL}.`
          );
        }
        const data = await api<{ checkoutUrl: string }>(
          '/api/licence-portal/checkout',
          {
            method: 'POST',
            token: session.accessToken,
            body: {
              planCode: selectedPlan.planId,
              billingPeriod: period,
              billingCurrency,
            },
          }
        );
        window.location.href = data.checkoutUrl;
        return;
      }
      const data = await api<{ message: string }>('/api/licence-portal/quote', {
        method: 'POST',
        token: session.accessToken,
        body: {
          planCode: selectedPlan.planId,
          billingPeriod: period,
          message: quoteMessage,
        },
      });
      setBanner(data.message || 'Quote request sent.');
      setQuoteMessage('');
    } catch (err: any) {
      setError(err?.message || 'Could not start purchase');
    } finally {
      setBusy(false);
    }
  }

  async function deactivate(instanceId: string) {
    if (!session?.accessToken || !selectedId) return;
    if (
      !window.confirm(
        'Deactivate this instance? The old server must stop. Then start the new server with the same licence key.'
      )
    ) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      await api(
        `/api/licence-portal/licences/${selectedId}/instances/${encodeURIComponent(instanceId)}/deactivate`,
        { method: 'POST', token: session.accessToken }
      );
      await loadInstances(selectedId, session.accessToken);
      await loadLicences(session.accessToken);
    } catch (err: any) {
      setError(err?.message || 'Deactivate failed');
    } finally {
      setBusy(false);
    }
  }

  async function revoke() {
    if (!session?.accessToken || !selectedId || !selected) return;
    if (String(selected.status).toUpperCase() !== 'ACTIVE') return;
    if (
      !window.confirm(
        'Cancel this licence? Activate and Reveal will stop working. This cannot be undone from the portal.'
      )
    ) {
      return;
    }
    setBusy(true);
    setError('');
    setSecret('');
    try {
      await api(`/api/licence-portal/licences/${selectedId}/revoke`, {
        method: 'POST',
        token: session.accessToken,
      });
      setBanner('Licence cancelled.');
      await loadLicences(session.accessToken);
      await loadInstances(selectedId, session.accessToken);
    } catch (err: any) {
      setError(err?.message || 'Revoke failed');
    } finally {
      setBusy(false);
    }
  }

  async function reveal() {
    if (!session?.accessToken || !selectedId) return;
    setBusy(true);
    setError('');
    try {
      const data = await api<{ secret: string }>(
        `/api/licence-portal/licences/${selectedId}/reveal-secret`,
        { method: 'POST', token: session.accessToken }
      );
      setSecret(data.secret);
    } catch (err: any) {
      setError(err?.message || 'Could not reveal secret');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0B1120] text-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-sm text-slate-400 mb-2">
          <Link href="/" className="hover:text-white">
            Autoconnecto
          </Link>{' '}
          · Licences
        </p>
        <h1 className="text-3xl font-semibold tracking-tight mb-2">
          On-prem licences
        </h1>
        <p className="text-slate-400 mb-8 max-w-2xl">
          Create an account, buy Startup / SME On-Prem (or request Business and
          above), download your key, install on your servers, and watch the seat
          go Active when Connected mode heartbeats. Need a{" "}
          <strong className="text-slate-200">hosted</strong> workspace instead
          (we run the cloud)?{" "}
          <a
            href="https://app.autoconnecto.in/signup"
            className="text-sky-400 hover:text-sky-300 underline"
          >
            Sign up for hosted plans
          </a>
          {" · "}
          <a
            href="https://www.autoconnecto.in/pricing"
            className="text-sky-400 hover:text-sky-300 underline"
          >
            Compare pricing
          </a>
          .
        </p>

        {banner ? (
          <p className="mb-4 rounded-lg border border-sky-700 bg-sky-950/40 px-3 py-2 text-sm text-sky-100">
            {banner}
          </p>
        ) : null}
        {catalogLoading ? (
          <p className="mb-4 text-sm text-slate-400">Loading catalogue…</p>
        ) : null}
        {error ? (
          <div className="mb-4 rounded-lg border border-red-800 bg-red-950/40 px-3 py-2 text-sm text-red-200 space-y-2">
            <p>{error}</p>
            <button
              type="button"
              className="text-sky-400 underline text-xs"
              onClick={() => void loadPublicCatalog()}
              disabled={catalogLoading}
            >
              Retry
            </button>
          </div>
        ) : null}
        {!catalogLoading && !catalogOk && !error ? (
          <div className="mb-4 rounded-lg border border-amber-800/60 bg-amber-950/30 px-3 py-2 text-sm text-amber-100 space-y-2">
            <p>Catalogue is unavailable. Refresh the page or try again later.</p>
            <button
              type="button"
              className="text-sky-400 underline text-xs"
              onClick={() => void loadPublicCatalog()}
              disabled={catalogLoading}
            >
              Retry
            </button>
          </div>
        ) : null}

        {/* Public catalogue stays visible while signed out — Helper/audit landing check. */}
        {!session && catalogOk && catalog.length > 0 ? (
          <section
            className="mb-8 rounded-xl border border-slate-700 bg-slate-900/40 p-5 space-y-4"
            aria-label="On-prem plans"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-medium text-slate-100">
                On-prem plans
              </h2>
              {install?.packageVersion ? (
                <p className="text-xs text-slate-400">
                  Latest package:{' '}
                  <span className="text-slate-200 font-mono">
                    v{String(install.packageVersion).replace(/^v/i, '')}
                  </span>
                  <span className="text-slate-500">
                    {' '}
                    · Sign in to download
                  </span>
                </p>
              ) : null}
            </div>
            <ul className="space-y-3">
              {catalog.map((p) => {
                const monthly = inr(p.priceMonthlyInr);
                const yearly = inr(p.priceYearlyInr);
                const onetime = inr(p.priceOnetimeInr);
                const priceBits = [
                  monthly ? `${monthly}/mo` : null,
                  yearly ? `${yearly}/yr` : null,
                  onetime ? `${onetime} one-time` : null,
                ].filter(Boolean);
                return (
                  <li
                    key={p.planId}
                    className="rounded-lg border border-slate-700/80 bg-slate-950/40 px-3 py-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-slate-100">
                        {p.displayName}
                      </p>
                      <p className="text-xs text-slate-400 font-mono">
                        {p.planId}
                      </p>
                    </div>
                    {p.description ? (
                      <p className="mt-1 text-sm text-slate-400">
                        {p.description}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm text-slate-300">
                      {p.quoteOnly
                        ? 'Quote only — request after you create an account'
                        : priceBits.length
                          ? priceBits.join(' · ')
                          : 'Pricing on request'}
                      {typeof p.deviceLimit === 'number'
                        ? ` · up to ${p.deviceLimit} devices`
                        : ''}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="text-sm text-slate-400">
              Sign in or create an account below to buy a self-serve plan or
              request a quote. Package download needs a signed-in session.
            </p>
          </section>
        ) : null}

        {!session ? (
          <form
            onSubmit={onAuth}
            className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 max-w-md space-y-4"
          >
            <p className="text-xs text-slate-400">
              Looking for hosted cloud plans?{" "}
              <a
                href="https://app.autoconnecto.in/signup"
                className="text-sky-400 hover:text-sky-300 underline"
              >
                Sign up on app.autoconnecto.in
              </a>
            </p>
            <div className="flex gap-3 text-sm">
              <button
                type="button"
                className={authMode === 'login' ? 'text-sky-400' : 'text-slate-500'}
                onClick={() => setAuthMode('login')}
              >
                Sign in
              </button>
              <button
                type="button"
                className={
                  authMode === 'register' ? 'text-sky-400' : 'text-slate-500'
                }
                onClick={() => setAuthMode('register')}
              >
                Create account
              </button>
            </div>
            {authMode === 'register' ? (
              <label className="block text-sm">
                Company
                <input
                  className="mt-1 w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </label>
            ) : null}
            <label className="block text-sm">
              Email
              <input
                className="mt-1 w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="block text-sm">
              Password
              <input
                className="mt-1 w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="rounded-md bg-sky-600 hover:bg-sky-500 px-4 py-2 text-sm font-medium disabled:opacity-60"
            >
              {busy
                ? 'Please wait…'
                : authMode === 'register'
                  ? 'Create account'
                  : 'Sign in'}
            </button>
            <p className="text-xs text-slate-500">
              Help:{' '}
              <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>{' '}
              ·{' '}
              <a className="underline" href={`mailto:${FOUNDER_EMAIL}`}>
                {FOUNDER_EMAIL}
              </a>
            </p>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-300">
                Signed in as <strong>{session.email}</strong>
                {session.companyName ? ` · ${session.companyName}` : ''}
              </p>
              <button
                type="button"
                onClick={logout}
                className="text-sm text-slate-400 hover:text-white underline"
              >
                Sign out
              </button>
            </div>

            <ol className="grid gap-2 sm:grid-cols-4 text-xs text-slate-300">
              {[
                '1. Choose plan',
                '2. Pay (Card or UPI)',
                '3. Reveal + download',
                '4. Install → License page',
              ].map((label) => (
                <li
                  key={label}
                  className="rounded-lg border border-slate-700 bg-slate-950/50 px-3 py-2"
                >
                  {label}
                </li>
              ))}
            </ol>
            {awaitingPay ? (
              <p className="text-sm text-amber-200">
                Confirming payment with Dodo… your licence will appear under Your
                licences when ready.
              </p>
            ) : null}

            <section className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-3">
              <h2 className="text-lg font-medium">Buy or request a licence</h2>
              <p className="text-xs text-slate-400">
                Self-serve plans open Dodo checkout — pay with <strong>Card</strong>{' '}
                or <strong>UPI</strong>. Use this portal email as the plant owner
                email when you run install.
              </p>
              <label className="block text-sm">
                Plan
                <select
                  className="mt-1 w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2"
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value)}
                >
                  {catalog.map((p) => (
                    <option key={p.planId} value={p.planId}>
                      {p.displayName || p.planId}
                      {p.selfServe ? ' (self-serve)' : ' (quote)'}
                    </option>
                  ))}
                </select>
              </label>
              {selectedPlan ? (
                <p className="text-xs text-slate-400">
                  {selectedPlan.dpsIncluded ?? '—'} DP/s ·{' '}
                  {selectedPlan.deviceLimit ?? '—'} devices
                  {selectedPlan.licenceNodes != null
                    ? ` · ${selectedPlan.licenceNodes} product node${
                        selectedPlan.licenceNodes === 1 ? '' : 's'
                      }`
                    : ''}
                  {selectedPlan.priceMonthlyInr != null
                    ? ` · ${inr(selectedPlan.priceMonthlyInr)}/mo${
                        selectedPlan.selfServe && !selectedPlan.checkoutMonthly
                          ? ' (offline)'
                          : ''
                      }`
                    : ''}
                  {selectedPlan.priceYearlyInr != null
                    ? ` · ${inr(selectedPlan.priceYearlyInr)}/yr${
                        selectedPlan.selfServe && !selectedPlan.checkoutYearly
                          ? ' (list — arrange offline)'
                          : ''
                      }`
                    : ''}
                  {selectedPlan.priceOnetimeInr != null
                    ? ` · ${inr(selectedPlan.priceOnetimeInr)} once`
                    : ''}
                </p>
              ) : null}
              <div className="flex gap-4 text-sm">
                <label>
                  <input
                    type="radio"
                    className="mr-2"
                    checked={period === 'monthly'}
                    onChange={() => setPeriod('monthly')}
                  />
                  Monthly
                  {selectedPlan?.selfServe && !selectedPlan.checkoutMonthly
                    ? ' (offline)'
                    : ''}
                </label>
                <label>
                  <input
                    type="radio"
                    className="mr-2"
                    checked={period === 'yearly'}
                    onChange={() => setPeriod('yearly')}
                  />
                  Yearly
                  {selectedPlan?.selfServe && !selectedPlan.checkoutYearly
                    ? ' (offline)'
                    : ''}
                </label>
              </div>
              {selectedPlan && !selectedPlan.selfServe ? (
                <label className="block text-sm">
                  Message (optional)
                  <textarea
                    className="mt-1 w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2"
                    rows={3}
                    value={quoteMessage}
                    onChange={(e) => setQuoteMessage(e.target.value)}
                  />
                </label>
              ) : null}
              {selectedPlan?.selfServe &&
              ((period === 'yearly' && !selectedPlan.checkoutYearly) ||
                (period === 'monthly' && !selectedPlan.checkoutMonthly)) ? (
                <p className="text-amber-200/90 text-sm rounded-md border border-amber-700/50 bg-amber-950/40 px-3 py-2">
                  <strong>
                    {period === 'yearly' ? 'Yearly' : 'Monthly'} for{' '}
                    {selectedPlan.displayName} is not available online.
                  </strong>{' '}
                  {period === 'yearly'
                    ? 'Switch to Monthly if it is enabled, or contact us: '
                    : 'Contact us: '}
                  <a className="underline" href={`tel:${SUPPORT_PHONE}`}>
                    {SUPPORT_PHONE_DISPLAY}
                  </a>
                  {' · '}
                  <a className="underline" href={`mailto:${FOUNDER_EMAIL}`}>
                    {FOUNDER_EMAIL}
                  </a>
                  {' · '}
                  <a
                    className="underline"
                    href={DOCS_PRICING_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pricing
                  </a>
                  .
                </p>
              ) : null}
              <button
                type="button"
                disabled={
                  busy ||
                  !selectedPlan ||
                  (selectedPlan.selfServe &&
                    ((period === 'yearly' && !selectedPlan.checkoutYearly) ||
                      (period === 'monthly' && !selectedPlan.checkoutMonthly)))
                }
                onClick={() => void buyOrQuote()}
                className="rounded-md bg-sky-600 hover:bg-sky-500 px-4 py-2 text-sm font-medium disabled:opacity-60"
              >
                {busy
                  ? 'Working…'
                  : selectedPlan?.selfServe &&
                      ((period === 'yearly' && !selectedPlan.checkoutYearly) ||
                        (period === 'monthly' &&
                          !selectedPlan.checkoutMonthly))
                    ? 'Not available online'
                    : selectedPlan?.selfServe
                      ? 'Pay with Dodo'
                      : 'Request quote'}
              </button>
            </section>

            {install ? (
              <section className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-2 text-sm">
                <h2 className="text-lg font-medium">Install</h2>
                <p className="text-slate-400">
                  {(selected && licenceInstall?.activateNote) ||
                    install.activateNote}
                </p>
                <p className="text-slate-300">
                  Packages are GitHub Release assets (Docker images + compose —
                  no product source). While updates are open you get{' '}
                  <strong>Latest</strong>; after the update year use{' '}
                  <strong>My version</strong> (entitled) to reinstall or move.
                  {install.downloadRequiresAuth
                    ? ' Sign in to download — the portal authenticates the Release for you.'
                    : null}
                </p>
                <p>
                  Guide:{' '}
                  <a
                    className="text-sky-400 underline"
                    href={install.docsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {install.docsUrl}
                  </a>
                </p>
                {(() => {
                  const assets =
                    selected && licenceInstall ? licenceInstall : install;
                  const signedIn = Boolean(session?.accessToken);
                  const latest = pickLatestPackageDownload(assets, signedIn);
                  const entitled = pickEntitledPackageDownload(
                    assets,
                    signedIn
                  );

                  const renderChoice = (
                    choice: ReturnType<typeof pickLatestPackageDownload>,
                    label: string
                  ) => {
                    if (choice.kind === 'auth-path') {
                      return (
                        <p>
                          {label}
                          {choice.versionLabel
                            ? ` (${choice.versionLabel})`
                            : ''}
                          :{' '}
                          <button
                            type="button"
                            className="text-sky-400 underline"
                            onClick={() =>
                              void downloadViaPortal(
                                choice.path,
                                session!.accessToken
                              ).catch((err) =>
                                setError(
                                  formatPortalFetchError(err, apiBase) ||
                                    'Download failed'
                                )
                              )
                            }
                          >
                            Download
                          </button>
                        </p>
                      );
                    }
                    if (choice.kind === 'public-url') {
                      return (
                        <p>
                          {label}
                          {choice.versionLabel
                            ? ` (${choice.versionLabel})`
                            : ''}
                          :{' '}
                          <a
                            className="text-sky-400 underline"
                            href={choice.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Download
                          </a>
                        </p>
                      );
                    }
                    if (choice.kind === 'sign-in') {
                      return (
                        <p className="text-slate-500">
                          Sign in above to download {label}.
                        </p>
                      );
                    }
                    if (choice.kind === 'closed') {
                      return (
                        <p className="text-slate-500">
                          Latest is closed for this licence (update year ended).
                          Use My version below, or renew AMC.
                        </p>
                      );
                    }
                    return <p className="text-slate-500">{choice.hint}</p>;
                  };

                  return (
                    <>
                      {renderChoice(latest, 'Latest')}
                      {selected || entitled.kind === 'auth-path' ||
                      entitled.kind === 'public-url'
                        ? renderChoice(entitled, 'My version')
                        : null}
                    </>
                  );
                })()}
                {install.scriptUrl ? (
                  <p>
                    Script:{' '}
                    <a
                      className="text-sky-400 underline"
                      href={install.scriptUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {install.scriptUrl}
                    </a>
                  </p>
                ) : null}
                <p>
                  Command:{' '}
                  <code className="text-slate-200">{install.installCommand}</code>
                </p>
              </section>
            ) : null}

            <section className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
              <h2 className="text-lg font-medium mb-3">Your licences</h2>
              {licences.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No licences on this account yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {licences.map((lic) => (
                    <li key={lic.licenceId}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(lic.licenceId)}
                        className={`w-full text-left rounded-lg border px-3 py-2 text-sm ${
                          selectedId === lic.licenceId
                            ? 'border-sky-500 bg-sky-950/40'
                            : 'border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <div className="font-medium">
                          {lic.planCode} · {lic.mode}
                          {String(lic.status).toUpperCase() !== 'ACTIVE'
                            ? ` · ${lic.status}`
                            : ''}
                        </div>
                        <div className="text-slate-400 font-mono text-xs break-all">
                          {lic.licenceId}
                        </div>
                        <div className="text-slate-400">
                          {lic.dpsIncluded} DP/s · {lic.deviceLimit} devices · seats{' '}
                          {lic.activeInstances}/{lic.productionSlots} · updates until{' '}
                          {when(lic.updatesUntil)}
                          {lic.entitledPackageVersion
                            ? ` · my ${lic.entitledPackageVersion}`
                            : ''}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {selected ? (
              <section className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-medium">
                    Delivery · {selected.planCode}
                    {String(selected.status).toUpperCase() !== 'ACTIVE'
                      ? ` · ${selected.status}`
                      : ''}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void reveal()}
                      disabled={
                        busy || String(selected.status).toUpperCase() !== 'ACTIVE'
                      }
                      className="rounded-md border border-slate-600 px-3 py-1.5 text-sm hover:border-sky-500 disabled:opacity-40"
                    >
                      Reveal licence key
                    </button>
                    {String(selected.status).toUpperCase() === 'ACTIVE' ? (
                      <button
                        type="button"
                        onClick={() => void revoke()}
                        disabled={busy}
                        className="rounded-md border border-red-800 px-3 py-1.5 text-sm text-red-300 hover:border-red-500"
                      >
                        Cancel licence
                      </button>
                    ) : null}
                  </div>
                </div>
                {secret ? (
                  <pre className="overflow-x-auto rounded-md bg-slate-950 p-3 text-xs text-emerald-300 whitespace-pre-wrap break-all">
                    {secret}
                  </pre>
                ) : null}
                <h3 className="font-medium text-sm">Active on site</h3>
                {instances.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    No instance activated yet. Install, set the key, start the
                    server — Connected mode registers here.
                  </p>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {instances.map((inst) => (
                      <li
                        key={inst.instance_id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded border border-slate-700 px-3 py-2"
                      >
                        <div>
                          <div className="font-medium">{inst.instance_id}</div>
                          <div className="text-slate-400">
                            {inst.status} · last seen {when(inst.last_seen_at)}
                            {inst.hostname ? ` · ${inst.hostname}` : ''}
                          </div>
                        </div>
                        {inst.status === 'ACTIVE' ? (
                          <button
                            type="button"
                            className="text-xs text-red-300 underline"
                            onClick={() => void deactivate(inst.instance_id)}
                          >
                            Deactivate
                          </button>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
}
