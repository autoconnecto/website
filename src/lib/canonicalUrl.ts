import { siteOrigin } from '@/lib/siteOrigin';

/**
 * Marketing HTML canonical URL. Always www + trailing slash (matches
 * next.config trailingSlash + sitemap). Prevents GSC
 * "Duplicate, Google chose different canonical than user".
 */
export function canonicalUrl(path: string = '/'): string {
  const base = siteOrigin();
  const raw = String(path || '/').trim() || '/';
  if (raw === '/') return `${base}/`;
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  // Leave real files alone (plans.json, llms.txt, images).
  if (/\.[a-z0-9]+$/i.test(withLeading.split('?')[0] || '')) {
    return `${base}${withLeading}`;
  }
  const noTrail = withLeading.replace(/\/+$/, '');
  return `${base}${noTrail}/`;
}
