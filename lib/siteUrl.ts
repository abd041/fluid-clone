/**
 * Canonical site origin for metadata, sitemap, and JSON-LD.
 * Set in production: NEXT_PUBLIC_SITE_URL=https://www.example.com
 */
export function getSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  try {
    return new URL(raw.endsWith("/") ? raw.slice(0, -1) : raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}
