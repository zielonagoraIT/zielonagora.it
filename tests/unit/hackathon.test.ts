import { describe, expect, it, vi } from "vitest";
import { fetchHackathonReadme, getHackathonContent, renderReadme } from "../../src/lib/hackathon";

const REPO = "zielonagoraIT/ai-dla-zielonejgory";

describe("renderReadme", () => {
  it("zamienia Markdown na HTML i obniża nagłówki o poziom (strona ma własne h1)", async () => {
    const html = await renderReadme("# Tytuł\n\n## Termin\n\nTekst **ważny**.", REPO);
    expect(html).toContain("<h2>Tytuł</h2>");
    expect(html).toContain("<h3>Termin</h3>");
    expect(html).toContain("<strong>ważny</strong>");
    expect(html).not.toContain("<h1");
  });

  it("obsługuje tabele i listy zadań (GitHub Flavored Markdown)", async () => {
    const html = await renderReadme("| a | b |\n|---|---|\n| 1 | 2 |\n\n- [x] gotowe", REPO);
    expect(html).toContain('<table tabindex="0">');
    expect(html).toContain('type="checkbox"');
  });

  it("usuwa surowy HTML, skrypty i niebezpieczne linki", async () => {
    const html = await renderReadme(
      [
        "<script>alert(1)</script>",
        '<img src="x" onerror="alert(1)">',
        '<iframe src="https://zlo.example"></iframe>',
        "[klik](javascript:alert(1))",
      ].join("\n\n"),
      REPO,
    );
    expect(html).not.toMatch(/<script|onerror|<iframe|javascript:/i);
  });

  it("ścieżki względne prowadzą do repo na GitHubie, bezwzględne zostają", async () => {
    const html = await renderReadme(
      "[Zasady](docs/zasady.md) [Strona](https://zielonagora.it) [Sekcja](#termin)\n\n![Logo](img/logo.png)",
      REPO,
    );
    expect(html).toContain(`href="https://github.com/${REPO}/blob/HEAD/docs/zasady.md"`);
    expect(html).toContain('href="https://zielonagora.it"');
    expect(html).toMatch(/href="#(user-content-)?termin"/);
    expect(html).toContain(`src="https://raw.githubusercontent.com/${REPO}/HEAD/img/logo.png"`);
  });

  it("linki zewnętrzne: nowa karta + dopisek dla czytnika ekranu; wewnętrzne bez zmian", async () => {
    const html = await renderReadme(
      "[Luma](https://luma.com/x) [Strona](https://zielonagora.it)",
      REPO,
    );
    expect(html).toContain(
      '<a href="https://luma.com/x" target="_blank" rel="noopener">Luma<span class="visually-hidden"> (otwiera się w nowej karcie)</span></a>',
    );
    expect(html).toContain('<a href="https://zielonagora.it">Strona</a>');
  });
});

describe("fetchHackathonReadme", () => {
  it("pyta publiczne API bez tokena", async () => {
    const fetchMock = vi.fn(async () => new Response("# Hackathon"));
    expect(await fetchHackathonReadme(REPO, fetchMock)).toBe("# Hackathon");
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://api.github.com/repos/${REPO}/readme`);
    expect(JSON.stringify(init.headers)).not.toMatch(/authorization/i);
  });

  it("repo prywatne (404): null, bez błędu", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    const notFound = vi.fn(async () => new Response("Not Found", { status: 404 }));
    expect(await fetchHackathonReadme(REPO, notFound)).toBeNull();
  });

  it("brak sieci, limit API (403) albo pusty plik: null, bez błędu", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const offline = vi.fn(async () => {
      throw new Error("brak sieci");
    });
    const rateLimited = vi.fn(async () => new Response("limit", { status: 403 }));
    const empty = vi.fn(async () => new Response("   "));
    expect(await fetchHackathonReadme(REPO, offline)).toBeNull();
    expect(await fetchHackathonReadme(REPO, rateLimited)).toBeNull();
    expect(await fetchHackathonReadme(REPO, empty)).toBeNull();
  });
});

describe("getHackathonContent", () => {
  it("zwraca gotowy HTML, gdy README jest dostępne", async () => {
    const ok = vi.fn(async () => new Response("# AI dla Zielonej Góry\n\nTermin: wkrótce"));
    expect(await getHackathonContent(REPO, ok)).toContain("<h2>AI dla Zielonej Góry</h2>");
  });
});
