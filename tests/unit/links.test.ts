import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Link from "../../src/components/Link.astro";
import { externalAttrs, isExternal } from "../../src/lib/links";

describe("isExternal", () => {
  it.each([
    ["https://luma.com/zielonagoraIT", true],
    ["http://example.com", true],
    ["https://github.com/zielonagoraIT/zielonagora.it", true],
    ["https://zielonagora.it/kalendarz", false],
    ["https://www.zielonagora.it/", false],
    ["/kalendarz", false],
    ["#poprzednie", false],
    ["mailto:kontakt@example.com", false],
  ])("%s → %s", (href, expected) => {
    expect(isExternal(href)).toBe(expected);
  });
});

describe("externalAttrs", () => {
  it("zewnętrzny: nowa karta i noopener", () => {
    expect(externalAttrs("https://luma.com")).toEqual({ target: "_blank", rel: "noopener" });
  });

  it("wewnętrzny: bez atrybutów", () => {
    expect(externalAttrs("/o-stronie")).toEqual({});
  });
});

describe("Link", () => {
  async function render(props: Record<string, string>, text = "Luma"): Promise<string> {
    const container = await AstroContainer.create();
    return container.renderToString(Link, { props, slots: { default: text } });
  }

  it("zewnętrzny: nowa karta + dopisek dla czytnika ekranu", async () => {
    const html = await render({ href: "https://luma.com" });
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener"');
    expect(html).toMatch(/Luma<span class="visually-hidden"[^>]*> \(otwiera się w nowej karcie\)/);
  });

  it("zewnętrzny z aria-label: dopisek w aria-label", async () => {
    const html = await render({ href: "https://github.com", "aria-label": "GitHub, kod strony" });
    expect(html).toContain('aria-label="GitHub, kod strony (otwiera się w nowej karcie)"');
    expect(html).not.toContain("visually-hidden");
  });

  it("wewnętrzny: zwykły link", async () => {
    const html = await render({ href: "/kalendarz" }, "Kalendarz");
    expect(html).not.toContain("target=");
    expect(html).not.toContain("nowej karcie");
  });
});
