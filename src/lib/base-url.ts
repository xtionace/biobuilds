/**
 * Base-path helpers for hosting under a sub-path (e.g. GitHub Pages at /biobuilds/).
 *
 * Vite's `import.meta.env.BASE_URL` is the configured `base` and always ends with "/".
 * Production builds use base "/" so every helper below is a no-op there.
 */
export const BASE_URL: string = import.meta.env.BASE_URL

/** React Router `basename`: must not end with a trailing slash ("/" for root). */
export const routerBasename: string = BASE_URL.replace(/\/$/, "") || "/"

/**
 * Prefix a root-absolute public-folder path ("/images/...", "/videos/...") with the
 * base path. Leaves relative URLs, protocol-relative URLs and absolute URLs untouched.
 */
export function withBase<T extends string | undefined>(path: T): T {
  if (!path) return path
  if (!path.startsWith("/") || path.startsWith("//")) return path
  const prefix = BASE_URL.replace(/\/$/, "")
  return (prefix + path) as T
}
