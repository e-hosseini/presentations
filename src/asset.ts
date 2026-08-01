/** Resolve a path under `public/` against Vite's base (needed for GitHub Pages). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, '')}`;
}
