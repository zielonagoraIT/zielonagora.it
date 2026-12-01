import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import EventList from "../../src/components/EventList.astro";
import type { LumaEvent } from "../../src/lib/luma";

const EVENT: LumaEvent = {
  uid: "evt-1",
  title: "zielonagora.IT #2: Testowe spotkanie",
  start: new Date("2027-01-13T17:00:00Z"),
  end: new Date("2027-01-13T19:00:00Z"),
  location: "Miasto food & friends, Zielona Góra",
  url: "https://luma.com/abc123",
};

async function render(
  events: LumaEvent[],
  variant: "upcoming" | "past" = "upcoming",
): Promise<string> {
  const container = await AstroContainer.create();
  return container.renderToString(EventList, { props: { events, variant, label: "Lista" } });
}

describe("EventList", () => {
  it("pokazuje tytuł, datę w czasie polskim, miejsce i link do zapisów", async () => {
    const html = await render([EVENT]);
    expect(html).toContain("zielonagora.IT #2: Testowe spotkanie");
    // 17:00 UTC w styczniu = 18:00 w Polsce
    expect(html).toMatch(/środa, 13 stycznia 2027.*18:00/);
    expect(html).toContain('datetime="2027-01-13T17:00:00.000Z"');
    expect(html).toContain("Miasto food &amp; friends, Zielona Góra");
    expect(html).toContain('href="https://luma.com/abc123"');
    expect(html).toMatch(/<h3[^>]*>zielonagora\.IT #2/);
  });

  it("link „Zapisz się” ma unikalną nazwę dla czytnika ekranu", async () => {
    const html = await render([EVENT]);
    expect(html).toMatch(/Zapisz się\s*<span class="visually-hidden"[^>]*>: zielonagora\.IT #2/);
  });

  it("wariant „past”: link „Szczegóły na Luma”", async () => {
    const html = await render([EVENT], "past");
    expect(html).toContain("Szczegóły na Luma");
    expect(html).not.toContain("Zapisz się");
    expect(html).toMatch(/<h3[^>]*>zielonagora\.IT #2/);
  });

  it("brak wydarzeń: nic się nie renderuje", async () => {
    expect((await render([])).trim()).toBe("");
  });
});
