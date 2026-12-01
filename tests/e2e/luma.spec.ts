import { expect, test } from "@playwright/test";

const LUMA = /^https:\/\/(?:[\w-]+\.)?(?:luma\.com|lu\.ma)\//;
const SHOW_CALENDAR = "Pokaż kalendarz z Luma";

test.beforeEach(async ({ page }) => {
  // Atrapa Lumy: testy nie zależą od cudzego serwera
  await page.route(LUMA, (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Atrapa kalendarza Luma</p>" }),
  );
});

test.describe("/kalendarz", () => {
  test("bez kliknięcia strona nie łączy się z Luma", async ({ page }) => {
    const lumaRequests: string[] = [];
    page.on("request", (request) => {
      if (LUMA.test(request.url())) lumaRequests.push(request.url());
    });
    await page.goto("/kalendarz");
    await page.waitForLoadState("networkidle");
    await expect(page.locator("iframe")).toHaveCount(0);
    expect(lumaRequests).toEqual([]);
  });

  test("zawsze jest widoczny link do kalendarza na Luma", async ({ page }) => {
    await page.goto("/kalendarz");
    await expect(
      page.locator('main a[href="https://luma.com/zielonagoraIT"]').first(),
    ).toBeVisible();
  });

  test("układ: H1 Kalendarz, H2 Najbliższe spotkanie, H2 Poprzednie spotkania", async ({
    page,
  }) => {
    await page.goto("/kalendarz");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kalendarz");
    const h2 = await page.getByRole("heading", { level: 2 }).allTextContents();
    expect(h2[0]).toMatch(/^Najbliższe spotkani[ea]$/);
    // Poprzednie spotkania są w kanale Luma (#0 i #1), więc sekcja musi być
    expect(h2[1]).toBe("Poprzednie spotkania");
    await expect(page.getByRole("list", { name: "Poprzednie spotkania" })).toBeVisible();
  });
});

/**
 * Na /kalendarz przycisk kalendarza Luma jest tylko, gdy są nadchodzące spotkania
 * (warianty sprawdza tests/unit/kalendarz-page.test.ts). Na /design-system jest zawsze,
 * więc tam testujemy jego działanie.
 */
test.describe("LumaEmbed (na /design-system)", () => {
  test("klik ładuje iframe z tytułem i przenosi do niego fokus", async ({ page }) => {
    await page.goto("/design-system");
    await page.getByRole("button", { name: SHOW_CALENDAR }).click();

    const iframe = page.locator("iframe");
    await expect(iframe).toHaveAttribute("title", "Kalendarz wydarzeń zielonagora.IT na Luma");
    await expect(iframe).toHaveAttribute("src", /^https:\/\/luma\.com\/embed\/calendar\/cal-/);
    await expect(iframe).toBeFocused();
    await expect(page.getByRole("button", { name: SHOW_CALENDAR })).toHaveCount(0);
  });

  test("działa z klawiatury (Enter na przycisku)", async ({ page }) => {
    await page.goto("/design-system");
    await page.getByRole("button", { name: SHOW_CALENDAR }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("iframe")).toBeVisible();
  });

  test.describe("bez JavaScriptu", () => {
    test.use({ javaScriptEnabled: false });

    test("przycisk kalendarza jest ukryty", async ({ page }) => {
      await page.goto("/design-system");
      await expect(page.getByRole("button", { name: SHOW_CALENDAR })).toBeHidden();
    });
  });
});
