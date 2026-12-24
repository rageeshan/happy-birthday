const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/**
 * Resolves local public asset paths, respecting optional NEXT_PUBLIC_BASE_PATH
 * for subpath deployments such as GitHub Pages project sites.
 */
export function resolveAssetPath(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return BASE_PATH ? `${BASE_PATH}${normalized}` : normalized;
}

export function formatCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");
  return `${current} / ${count}`;
}
