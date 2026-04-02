/**
 * Safe base URL for metadata, sitemap, JSON-LD.
 * `NEXT_PUBLIC_SITE_URL` without protocol (e.g. `example.com`) would throw in `new URL()` — we normalize.
 */
export function getPublicSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://mohanreddy.dev";
  if (/^https?:\/\//i.test(raw)) {
    const u = raw.replace(/\/+$/, "");
    return u.length > 0 ? u : "https://mohanreddy.dev";
  }
  const host = raw.replace(/^\/+/, "").replace(/\/+$/, "");
  return host.length > 0 ? `https://${host}` : "https://mohanreddy.dev";
}

export function getMetadataBase(): URL {
  try {
    return new URL(getPublicSiteUrl());
  } catch {
    return new URL("https://mohanreddy.dev");
  }
}
