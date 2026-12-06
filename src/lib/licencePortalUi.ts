/**
 * Pure helpers for the on-prem Licence Portal UI.
 * Keep in step with backend/src/licence-portal/portal-download-ui.ts (jest covers that copy).
 */

export type InstallAssetsLike = {
  packageVersion?: string | null;
  packageUrl?: string | null;
  latestPackageUrl?: string | null;
  latestPackageDownloadPath?: string | null;
  entitledPackageVersion?: string | null;
  entitledPackageUrl?: string | null;
  entitledPackageDownloadPath?: string | null;
  downloadRequiresAuth?: boolean;
  updatesOpen?: boolean;
};

export type PackageDownloadChoice =
  | { kind: "auth-path"; path: string; versionLabel: string | null }
  | { kind: "public-url"; url: string; versionLabel: string | null }
  | { kind: "sign-in" }
  | { kind: "closed" }
  | { kind: "unavailable"; hint: string };

/** Prefer authenticated download-url; never use public packageUrl when auth is required. */
export function pickLatestPackageDownload(
  assets: InstallAssetsLike,
  signedIn: boolean
): PackageDownloadChoice {
  const path = assets.latestPackageDownloadPath || null;
  const versionLabel = assets.packageVersion || null;
  if (path) {
    if (signedIn) return { kind: "auth-path", path, versionLabel };
    return { kind: "sign-in" };
  }
  if (assets.downloadRequiresAuth) {
    return signedIn
      ? {
          kind: "unavailable",
          hint: "Authenticated download is not configured for Latest yet.",
        }
      : { kind: "sign-in" };
  }
  if (assets.updatesOpen === false) return { kind: "closed" };
  const url = assets.latestPackageUrl ?? assets.packageUrl ?? null;
  if (url) return { kind: "public-url", url, versionLabel };
  return {
    kind: "unavailable",
    hint: "Latest package appears after Autoconnecto publishes a GitHub Release for this channel.",
  };
}

export function pickEntitledPackageDownload(
  assets: InstallAssetsLike,
  signedIn: boolean
): PackageDownloadChoice {
  const path = assets.entitledPackageDownloadPath || null;
  const versionLabel = assets.entitledPackageVersion || null;
  if (path) {
    if (signedIn) return { kind: "auth-path", path, versionLabel };
    return { kind: "sign-in" };
  }
  if (assets.downloadRequiresAuth) {
    return {
      kind: "unavailable",
      hint: versionLabel
        ? "Sign in to download My version."
        : "My version is recorded after the plant activates or heartbeats while updates are open.",
    };
  }
  const url = assets.entitledPackageUrl || null;
  if (url) return { kind: "public-url", url, versionLabel };
  return {
    kind: "unavailable",
    hint: "My version is recorded after the plant activates or heartbeats while updates are open.",
  };
}

/** Turn TypeError "Failed to fetch" into an actionable portal message. */
export function formatPortalFetchError(
  err: unknown,
  apiBase: string
): string {
  const raw =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : "Request failed";
  if (/failed to fetch|networkerror|load failed|fetch failed/i.test(raw)) {
    return (
      `Cannot reach the Licence Portal API at ${apiBase}. ` +
      "Check your network, or try again shortly. If this persists, contact support@autoconnecto.in."
    );
  }
  return raw || "Request failed";
}

export const EMPTY_CATALOGUE_ERROR =
  "On-prem plans did not load (empty catalogue). Check the API, then Retry.";

export type CataloguePlanLike = {
  planId: string;
  displayName?: string;
  [key: string]: unknown;
};

/**
 * Anonymous (signed-out) catalogue landing state for the Licence Portal.
 * Failure must never look like a blank success — always expose error + Retry.
 * Keep in step with backend/src/licence-portal/portal-download-ui.ts.
 */
export type AnonymousCatalogView = {
  catalogOk: boolean;
  catalog: CataloguePlanLike[];
  install: InstallAssetsLike | null;
  error: string;
  /** Show Retry control (API failure or empty catalogue). */
  showRetry: boolean;
  /** Signed-out plan list + Latest package block. */
  showAnonymousCatalogue: boolean;
  packageVersion: string | null;
};

export function resolveAnonymousCatalogLoad(input: {
  apiBase: string;
  /** Set when catalog and/or install-assets fetch threw. */
  fetchError?: unknown;
  catalog?: unknown;
  install?: unknown;
}): AnonymousCatalogView {
  if (input.fetchError != null) {
    return {
      catalogOk: false,
      catalog: [],
      install: null,
      error: formatPortalFetchError(input.fetchError, input.apiBase),
      showRetry: true,
      showAnonymousCatalogue: false,
      packageVersion: null,
    };
  }

  const plans = Array.isArray(input.catalog)
    ? (input.catalog as CataloguePlanLike[]).filter(
        (p) => p && typeof p === "object" && typeof p.planId === "string"
      )
    : [];
  const install =
    input.install && typeof input.install === "object"
      ? (input.install as InstallAssetsLike)
      : null;

  if (!plans.length) {
    return {
      catalogOk: false,
      catalog: [],
      install: null,
      error: EMPTY_CATALOGUE_ERROR,
      showRetry: true,
      showAnonymousCatalogue: false,
      packageVersion: null,
    };
  }

  const packageVersion =
    install?.packageVersion != null && String(install.packageVersion).trim()
      ? String(install.packageVersion).replace(/^v/i, "")
      : null;

  return {
    catalogOk: true,
    catalog: plans,
    install,
    error: "",
    showRetry: false,
    showAnonymousCatalogue: true,
    packageVersion,
  };
}
