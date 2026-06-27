// Single source of truth for the site's public origin. Override per environment
// via NEXT_PUBLIC_SITE_URL; the fallback keeps build + local dev working when the
// env var is unset. Value is baked at build time (static metadata routes).
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kedairempah78.com";
