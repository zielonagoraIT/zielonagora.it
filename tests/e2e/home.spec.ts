import { expect, test } from "@playwright/test";
import { SITE } from "../../src/config/site";

const ADDRESS = ["marcin", "zielonagora.it"].join("@");

test.describe("mail kontaktowy", () => {
  test("z JavaScriptem: klikalny link mailto", async ({ page }) => {
    await page.goto("/");
    const link = page.locator("#kontakt").getByRole("link", { name: ADDRESS });
    await expect(link).toHaveAttribute("href", `mailto:${ADDRESS}`);
  });

  test.describe("bez JavaScriptu", () => {
    test.use({ javaScriptEnabled: false });

    test("czytelna wersja tekstowa, bez adresu w kodzie", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("#kontakt")).toContainText(
        "marcin (małpa) zielonagora (kropka) it",
      );
      expect(await page.content()).not.toContain(ADDRESS);
    });
  });
});

test("przycisk „Kalendarz spotkań” prowadzi do /kalendarz", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Kalendarz spotkań" }).click();
  await expect(page).toHaveURL(/\/kalendarz$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kalendarz");
});

// Zachowanie zależy od konfiguracji: test sprawdza wariant, który jest aktualnie ustawiony
test("Discord jest głównym przyciskiem, gdy link jest w konfiguracji", async ({ page }) => {
  await page.goto("/");
  const discord = page.getByRole("link", { name: "Dołącz do Discorda" });
  const events = page.getByRole("link", { name: "Kalendarz spotkań" });

  if (SITE.discordUrl && SITE.discordComingSoon) {
    const button = page.getByRole("button", { name: "Dołącz do Discorda" });
    const soon = page.getByText("Coming Soon");
    await expect(button).toHaveClass(/button--primary/);
    await expect(events).toHaveClass(/button--secondary/);
    await expect(soon).toBeHidden();
    await button.click();
    await expect(soon).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(soon).toBeHidden();
  } else if (SITE.discordUrl) {
    await expect(discord).toHaveAttribute("href", SITE.discordUrl);
    await expect(discord).toHaveClass(/button--primary/);
    await expect(events).toHaveClass(/button--secondary/);
  } else {
    await expect(discord).toHaveCount(0);
    await expect(events).toHaveClass(/button--primary/);
  }
});

test("na stronie głównej nie ma sekcji „Dotychczas” ani „Najbliższe spotkania”", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Dotychczas" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Najbliższe spotkania" })).toHaveCount(0);
});

test("zapowiedź hackathonu prowadzi do /hackathon", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Dowiedz się więcej" }).click();
  await expect(page).toHaveURL(/\/hackathon$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI dla Zielonej Góry");
});
