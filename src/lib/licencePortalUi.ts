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
