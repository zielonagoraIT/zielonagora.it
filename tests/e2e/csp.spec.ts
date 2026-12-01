import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { builtPages } from "./pages";

/**
 * `astro preview` nie zna vercel.json, więc doklejamy jego nagłówki sami.
 * Dzięki temu każdy błąd w CSP wychodzi w testach, a nie na produkcji.
 */
interface VercelConfig {
  headers: { source: string; headers: { key: string; value: string }[] }[];
}
const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as VercelConfig;
const SECURITY_HEADERS = Object.fromEntries(
  (vercel.headers.find((rule) => rule.source === "/(.*)")?.headers ?? []).map((h) => [
    h.key.toLowerCase(),
    h.value,
  ]),
);
// upgrade-insecure-requests zamieniłby lokalne http:// na https:// i nic by się nie załadowało
const CSP = (SECURITY_HEADERS["content-security-policy"] ?? "").replace(
  /;?\s*upgrade-insecure-requests/,
  "",
);

async function withProductionHeaders(page: Page): Promise<string[]> {
  await page.route(/^http:\/\/localhost:\d+\//, async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), ...SECURITY_HEADERS, "content-security-policy": CSP },
    });
  });
  // Atrapa Lumy (frame-src i tak sprawdza adres, a test nie zależy od cudzego serwera)
  await page.route(/^https:\/\/luma\.com\//, (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Atrapa</p>" }),
  );

  const violations: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && /Content Security Policy/i.test(message.text())) {
      violations.push(message.text());
    }
  });
  return violations;
}

test("vercel.json: CSP bez wyjątków dla skryptów, w ramce tylko Luma", () => {
  expect(CSP).toMatch(/script-src 'self';/);
  expect(CSP).not.toMatch(/script-src[^;]*unsafe/);
  expect(CSP).toMatch(/frame-src https:\/\/luma\.com;/);
  expect(CSP).toMatch(/frame-ancestors 'none'/);
  expect(SECURITY_HEADERS["strict-transport-security"]).toMatch(/max-age=\d{8,}/);
});

for (const path of builtPages()) {
  test(`CSP: ${path} ładuje się bez zablokowanych zasobów`, async ({ page }) => {
    const violations = await withProductionHeaders(page);
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    expect(violations).toEqual([]);
  });
}

test("CSP: mail składa się w link, kalendarz Luma ładuje się w ramce", async ({ page }) => {
  const violations = await withProductionHeaders(page);
  await page.goto("/design-system");
  await expect(
    page.getByRole("link", { name: ["marcin", "zielonagora.it"].join("@") }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Pokaż kalendarz z Luma" }).click();
  await expect(page.frameLocator("iframe").getByText("Atrapa")).toBeVisible();
  expect(violations).toEqual([]);
});
