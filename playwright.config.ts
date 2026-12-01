import { defineConfig, devices } from "@playwright/test";

// Inny port niż serwer deweloperski (4321), żeby testy nigdy nie trafiły w tryb dev
const PORT = 4322;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 1 : 0,
  reporter: process.env["CI"] ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "pl-PL",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    // 320 px: wymóg WCAG 1.4.10 (reflow)
    {
      name: "mobile-320",
      use: { ...devices["Desktop Chrome"], viewport: { width: 320, height: 640 } },
    },
  ],
  // Testujemy zbudowaną stronę (dist/), tak jak zobaczy ją użytkownik
  webServer: {
    command: `pnpm preview --port ${PORT}`,
    port: PORT,
    reuseExistingServer: !process.env["CI"],
  },
});
