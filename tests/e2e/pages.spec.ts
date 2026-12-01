import { expect, test } from "@playwright/test";

const ADDRESS = ["marcin", "zielonagora.it"].join("@");

test.describe("stopka", () => {
  test("linki: Jak powstała ta strona, Design System, Polityka prywatności, GitHub", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Informacje o stronie" });
    for (const [name, href] of [
      ["Jak powstała ta strona", "/o-stronie"],
      ["Design System", "/design-system"],
      ["Polityka prywatności", "/polityka-prywatnosci"],
    ] as const) {
      await expect(nav.getByRole("link", { name })).toHaveAttribute("href", href);
    }
    await expect(page.locator("footer")).toContainText("Bez cookies");
    await expect(nav.getByRole("link", { name: "GitHub, kod strony" })).toHaveAttribute(
      "href",
      "https://github.com/zielonagoraIT/zielonagora.it",
    );
  });
});

test("/hackathon: bez dostępu do repo pokazuje wersję „wkrótce”, a build się nie wywraca", async ({
  page,
}) => {
  await page.goto("/hackathon");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI dla Zielonej Góry");
  // Repo jest prywatne, dopóki nie zostanie otwarte; po otwarciu test zobaczy treść z GitHuba
  const source = await page.locator("[data-source]").getAttribute("data-source");
  expect(["fallback", "github"]).toContain(source);
  if (source === "fallback") {
    await expect(page.locator("main")).toContainText("dopracowujemy właśnie teraz");
  }
});

test("/o-stronie: fakty z TRESCI i linki do repo, CLAUDE.md, ADR", async ({ page }) => {
  await page.goto("/o-stronie");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jak powstała ta strona");
  await expect(page.locator("main")).toContainText("Człowiek zatwierdza każdą zmianę.");
  await expect(page.getByRole("link", { name: "Instrukcje dla AI (CLAUDE.md)" })).toHaveAttribute(
    "href",
    /CLAUDE\.md$/,
  );
  await expect(page.getByRole("link", { name: "Zapisane decyzje (docs/adr)" })).toHaveAttribute(
    "href",
    /docs\/adr$/,
  );
});

test("/polityka-prywatnosci: tekst, link do polityki Luma i chroniony mail", async ({ page }) => {
  await page.goto("/polityka-prywatnosci");
  await expect(page.locator("main")).toContainText("nie używa plików cookies");
  await expect(page.getByRole("link", { name: "polityka prywatności Luma" })).toHaveAttribute(
    "href",
    "https://luma.com/privacy-policy",
  );
  await expect(page.getByRole("link", { name: ADDRESS })).toHaveAttribute(
    "href",
    `mailto:${ADDRESS}`,
  );
});

test("/design-system: tabela kontrastu bez ani jednej niespełnionej pary", async ({ page }) => {
  await page.goto("/design-system");
  const table = page.getByRole("table");
  await expect(table.getByRole("row")).not.toHaveCount(0);
  await expect(table).not.toContainText("NIE SPEŁNIA");
  await expect(table).toContainText("spełnia");
});
