import { expect, test } from "@playwright/test";
import { SITE } from "../../src/config/site";

test.describe("menu główne", () => {
  test("ma linki Hackathon, Kalendarz i GitHub z czytelnymi nazwami", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Menu główne" });
    await expect(nav.getByRole("link", { name: "Hackathon" })).toHaveAttribute(
      "href",
      "/hackathon",
    );
    await expect(nav.getByRole("link", { name: "Kalendarz", exact: true })).toHaveAttribute(
      "href",
      "/kalendarz",
    );
    await expect(nav.getByRole("link", { name: "Kod strony na GitHubie" })).toHaveAttribute(
      "href",
      "https://github.com/zielonagoraIT/zielonagora.it",
    );
  });

  test("ikona Discorda jest w menu tylko, gdy link jest w konfiguracji", async ({ page }) => {
    await page.goto("/");
    const discord = page
      .getByRole("navigation", { name: "Menu główne" })
      .getByRole(SITE.discordComingSoon ? "button" : "link", { name: "Discord zielonagora.IT" });
    if (SITE.discordUrl && SITE.discordComingSoon) {
      const soon = page.locator("#discord-soon-nav");
      await expect(soon).toBeHidden();
      await discord.click();
      await expect(soon).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(soon).toBeHidden();
    } else if (SITE.discordUrl) {
      await expect(discord).toHaveAttribute("href", SITE.discordUrl);
    } else {
      await expect(discord).toHaveCount(0);
    }
  });

  test("bieżąca strona oznaczona aria-current", async ({ page }) => {
    await page.goto("/hackathon");
    await expect(
      page
        .getByRole("navigation", { name: "Menu główne" })
        .getByRole("link", { name: "Hackathon" }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("„Kalendarz” prowadzi do /kalendarz i jest oznaczony jako bieżąca strona", async ({
    page,
  }) => {
    await page.goto("/hackathon");
    await page.getByRole("link", { name: "Kalendarz", exact: true }).click();
    await expect(page).toHaveURL(/\/kalendarz$/);
    await expect(page.getByRole("link", { name: "Kalendarz", exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("adres kanoniczny bez końcówki .html", async ({ page }) => {
    await page.goto("/kalendarz");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://zielonagora.it/kalendarz",
    );
  });

  test("kolejność Tab: przejdź do treści, logo, Hackathon, Kalendarz, Discord, GitHub", async ({
    page,
  }) => {
    const expected = [
      "Przejdź do treści",
      "zielonagora.it",
      "Hackathon",
      "Kalendarz",
      ...(SITE.discordUrl
        ? [
            SITE.discordComingSoon
              ? "Discord zielonagora.IT"
              : "Discord zielonagora.IT (otwiera się w nowej karcie)",
          ]
        : []),
      "Kod strony na GitHubie (otwiera się w nowej karcie)",
    ];
    await page.goto("/");
    const names: string[] = [];
    for (let i = 0; i < expected.length; i++) {
      await page.keyboard.press("Tab");
      names.push(
        await page.evaluate(() => {
          const el = document.activeElement;
          const text = el?.getAttribute("aria-label") ?? el?.textContent ?? "";
          return text.replace(/\s+/g, " ").trim();
        }),
      );
    }
    expect(names).toEqual(expected);
  });

  test("ikony-linki mają cel dotykowy min. 24×24 px", async ({ page }) => {
    await page.goto("/");
    const box = await page.getByRole("link", { name: "Kod strony na GitHubie" }).boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(24);
    expect(box?.height).toBeGreaterThanOrEqual(24);
  });
});
