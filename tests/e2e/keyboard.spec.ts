import { expect, test } from "@playwright/test";

test("pierwszy Tab pokazuje link „Przejdź do treści”, Enter przenosi fokus do treści", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: "Przejdź do treści" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();

  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("logo w nagłówku prowadzi na stronę główną i ma czytelną nazwę", async ({ page }) => {
  await page.goto("/404");
  const home = page.getByRole("link", { name: "zielonagora.it, strona główna" });
  await expect(home).toHaveAttribute("href", "/");
});

test("fokus jest widoczny (ramka w kolorze akcentu)", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const el = document.activeElement;
    return el ? getComputedStyle(el).outlineStyle : "none";
  });
  expect(outline).not.toBe("none");
});
