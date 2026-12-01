// Sprawdza, że adres e-mail nie występuje jawnie w zbudowanej stronie (dist/).
// Łapie też typowe zapisy encji HTML i kodowania URL małpy.
// Użycie: node scripts/check-no-email.mjs  (po pnpm build)
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const TEXT_FILES = /\.(html|js|css|json|xml|txt|webmanifest)$/;
const AT = String.raw`(?:@|&#0*64;|&#x0*40;|%40)`;
const PATTERN = new RegExp(String.raw`marcin\s*${AT}\s*zielonagora(?:\.|&#0*46;|&#x0*2e;)it`, "i");

const found = readdirSync(DIST, { recursive: true, encoding: "utf8" })
  .filter((file) => TEXT_FILES.test(file))
  .filter((file) => PATTERN.test(readFileSync(join(DIST, file), "utf8")));

if (found.length > 0) {
  console.error(`Adres e-mail jawnie w plikach:\n  ${found.join("\n  ")}`);
  process.exit(1);
}
console.log("Adres e-mail nie występuje jawnie w dist/: OK");
