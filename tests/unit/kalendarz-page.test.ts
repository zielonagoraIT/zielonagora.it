import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { LumaEvent } from "../../src/lib/luma";

// Podstawiamy pobieranie z Luma, żeby sprawdzić każdy wariant strony niezależnie od sieci
const fetchLumaEvents = vi.fn<() => Promise<LumaEvent[] | null>>();
vi.mock("../../src/lib/luma", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../src/lib/luma")>()),
  fetchLumaEvents: () => fetchLumaEvents(),
}));

const { default: KalendarzPage } = await import("../../src/pages/kalendarz.astro");

function event(title: string, startIso: string): LumaEvent {
  const start = new Date(startIso);
  return {
    uid: title,
    title,
    start,
    end: new Date(start.getTime() + 2 * 60 * 60 * 1000),
    location: "Zielona Góra",
    url: "https://luma.com/abc123",
  };
}

const FUTURE = event("Przyszłe spotkanie", "2099-01-13T17:00:00Z");
const FUTURE_2 = event("Jeszcze późniejsze spotkanie", "2099-02-13T17:00:00Z");
const PAST = event("Dawne spotkanie", "2020-01-13T17:00:00Z");

async function render(): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(KalendarzPage, { partial: false });
}

/** Teksty nagłówków h1–h3 w kolejności, jak widzi je czytnik ekranu. */
function headings(html: string): string[] {
  return [...html.matchAll(/<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/g)].map(
    ([, tag, text]) => `${tag}: ${text?.replace(/<[^>]+>/g, "").trim()}`,
  );
}

describe("/kalendarz", () => {
  beforeEach(() => fetchLumaEvents.mockReset());

  it("jest spotkanie: układ H1 Kalendarz, H2 Najbliższe, H2 Poprzednie", async () => {
    fetchLumaEvents.mockResolvedValue([FUTURE, PAST]);
    const html = await render();
    expect(headings(html)).toEqual([
      "h1: Kalendarz",
      "h2: Najbliższe spotkanie",
      "h3: Przyszłe spotkanie",
      "h2: Poprzednie spotkania",
      "h3: Dawne spotkanie",
    ]);
    expect(html).toContain("Kalendarz spotkań");
    expect(html).toContain("Wszystkie wydarzenia i zapisy prowadzimy na Luma.");
    expect(html).toContain("Zapisz się");
    expect(html).toContain("Pokaż kalendarz z Luma");
    expect(html).not.toContain("Kolejne spotkanie jest w przygotowaniu");
  });

  it("kilka nadchodzących: nagłówek w liczbie mnogiej", async () => {
    fetchLumaEvents.mockResolvedValue([FUTURE, FUTURE_2]);
    expect(headings(await render())).toContain("h2: Najbliższe spotkania");
  });

  it("brak nadchodzących: karta z CTA subskrypcji, poprzednie pod spodem", async () => {
    fetchLumaEvents.mockResolvedValue([PAST]);
    const html = await render();
    expect(headings(html)).toEqual([
      "h1: Kalendarz",
      "h2: Najbliższe spotkanie",
      "h2: Poprzednie spotkania",
      "h3: Dawne spotkanie",
    ]);
    expect(html).toContain("Kolejne spotkanie jest w przygotowaniu");
    expect(html).toMatch(
      /href="https:\/\/luma\.com\/zielonagoraIT"[^>]*>\s*Zasubskrybuj kalendarz/,
    );
    expect(html).not.toContain("Pokaż kalendarz z Luma");
  });

  it("brak jakichkolwiek spotkań: bez sekcji poprzednich", async () => {
    fetchLumaEvents.mockResolvedValue([]);
    const html = await render();
    expect(html).toContain("Zasubskrybuj kalendarz");
    expect(html).not.toContain("Poprzednie spotkania");
  });

  it("Luma nie odpowiedziała: link i przycisk kalendarza Luma, bez karty", async () => {
    fetchLumaEvents.mockResolvedValue(null);
    const html = await render();
    expect(html).not.toContain("Kolejne spotkanie jest w przygotowaniu");
    expect(html).toContain("Pokaż kalendarz z Luma");
    expect(html).toContain('href="https://luma.com/zielonagoraIT"');
  });
});
