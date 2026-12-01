/**
 * Publiczny adres strony z wewnętrznej ścieżki Astro.
 * Przy buildzie (build.format: "file") ścieżka ma końcówkę .html, np. /hackathon.html, /index.html,
 * a odwiedzający widzi /hackathon i /.
 */
export function pagePath(pathname: string): string {
  return pathname.replace(/(index)?\.html$/, "").replace(/(.)\/$/, "$1") || "/";
}
