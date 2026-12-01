// Sprawdza martwe linki wewnętrzne w zbudowanej stronie (dist/).
// Każdy href/src zaczynający się od „/” musi wskazywać na istniejący plik.
// Użycie: node scripts/check-links.mjs  (po pnpm build)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist";

function listHtml(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listHtml(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

/** Adres /o-stronie może być plikiem o-stronie.html albo katalogiem z index.html. */
function targetExists(pathname) {
  const clean = decodeURIComponent(pathname).replace(/\/$/, "");
  if (clean === "") return existsSync(join(DIST, "index.html"));
  return [clean, `${clean}.html`, join(clean, "index.html")].some((p) => existsSync(join(DIST, p)));
}

const broken = [];
for (const file of listHtml(DIST)) {
  const html = readFileSync(file, "utf8");
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    if (url.startsWith("//")) continue; // adres zewnętrzny bez protokołu
    const pathname = url.split(/[?#]/)[0] ?? "";
    if (!targetExists(pathname)) broken.push(`${relative(DIST, file)} -> ${url}`);
  }
}

if (broken.length > 0) {
  console.error(`Martwe linki wewnętrzne (${broken.length}):\n  ${broken.join("\n  ")}`);
  process.exit(1);
}
console.log("Linki wewnętrzne: OK");
