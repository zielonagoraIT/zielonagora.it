import { expect, test } from "@playwright/test";
import { builtPages } from "./pages";

/**
 * Każdy link poza zielonagora.it: nowa karta, rel="noopener" i ostrzeżenie dla czytnika ekranu.
 * Sprawdzane na każdej zbudowanej stronie, więc nowy link bez tych atrybutów nie przejdzie CI.
 */
for (const path of builtPages()) {
  test(`${path}: linki zewnętrzne otwierają się w nowej karcie, z ostrzeżeniem`, async ({
    page,
  }) => {
    await page.goto(path);
    const links = page.locator('a[href^="http"]:not([href^="https://zielonagora.it"])');
    const count = await links.count();
    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      const href = await link.getAttribute("href");
      await expect(link, href ?? "").toHaveAttribute("target", "_blank");
      await expect(link, href ?? "").toHaveAttribute("rel", /noopener/);
      await expect(link, href ?? "").toHaveAccessibleName(/\(otwiera się w nowej karcie\)$/);
    }
  });
}

test("linki wewnętrzne otwierają się w tej samej karcie", async ({ page }) => {
  await page.goto("/");
  const internal = page.locator('a[href^="/"], a[href^="#"]');
  expect(await internal.count()).toBeGreaterThan(0);
  await expect(page.locator('a[href^="/"][target], a[href^="#"][target]')).toHaveCount(0);
});
