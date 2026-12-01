import { readdirSync } from "node:fs";

/** Wszystkie strony ze zbudowanego dist/, żeby żadna nie uciekła testom dostępności. */
export function builtPages(): string[] {
  return readdirSync("dist", { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".html"))
    .map((file) => {
      const path = file.replaceAll("\\", "/").replace(/(index)?\.html$/, "");
      return `/${path}`.replace(/\/$/, "") || "/";
    })
    .sort();
}
