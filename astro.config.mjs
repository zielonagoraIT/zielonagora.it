// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://zielonagora.it",
  output: "static",
  trailingSlash: "never",
  build: {
    // /o-stronie.html zamiast /o-stronie/index.html: adresy bez ukośnika na końcu
    format: "file",
    // Style zawsze jako pliki .css, nie <style> w HTML: CSP bez 'unsafe-inline' dla style-src
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      // Skrypty zawsze jako osobne pliki, nie wklejane w HTML:
      // pozwala to na ścisłą politykę CSP (script-src 'self') bez wyjątków.
      assetsInlineLimit: 0,
    },
  },
  i18n: {
    locales: ["pl", "en"],
    defaultLocale: "pl",
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
