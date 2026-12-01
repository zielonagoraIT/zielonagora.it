// @ts-check
import eslintPluginAstro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig(
  { ignores: ["dist/", ".astro/", "node_modules/", "playwright-report/", "test-results/"] },
  ...tseslint.configs.strict,
  ...eslintPluginAstro.configs.recommended,
  // Reguły dostępności (WCAG) sprawdzane już na etapie pisania kodu
  ...eslintPluginAstro.configs["jsx-a11y-strict"],
  {
    rules: {
      // Przewijane pudełko (np. szeroka tabela) musi być osiągalne z klawiatury: wzorzec
      // role="region" + aria-label + tabindex="0" (reguła axe scrollable-region-focusable).
      "astro/jsx-a11y/no-noninteractive-tabindex": ["error", { roles: ["tabpanel", "region"] }],
    },
  },
  {
    files: ["scripts/**/*.mjs", "*.config.*"],
    languageOptions: { globals: globals.node },
  },
);
