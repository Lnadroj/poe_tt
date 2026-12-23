/** URL of a file in public/, given as "/icons/x.webp". Adds the base path when the site is served from a subfolder (GitHub Pages). */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
