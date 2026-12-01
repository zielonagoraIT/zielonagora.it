import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE } from "../../src/config/site";
import { contrastRatio } from "../../src/lib/contrast";
import { parseRootTokens, resolveToken } from "../../src/lib/css-tokens";
import { CONTRAST_PAIRS } from "../../src/styles/contrast-pairs";

const css = readFileSync(new URL("../../src/styles/tokens.css", import.meta.url), "utf8");
const tokens = parseRootTokens(css);

describe("tokeny kolorów spełniają WCAG 2.2 AA", () => {
  it.each(CONTRAST_PAIRS)(
    "$usage: $foreground na $background (min. $min:1)",
    ({ foreground, background, min }) => {
      const ratio = contrastRatio(
        resolveToken(tokens, foreground),
        resolveToken(tokens, background),
      );
      expect(ratio).toBeGreaterThanOrEqual(min);
    },
  );
});

describe("parseRootTokens", () => {
  it("rozwija odwołania var()", () => {
    expect(resolveToken(tokens, "--tk-accent")).toBe("#35ff65");
  });

  it("theme-color w konfiguracji = kolor tła strony", () => {
    expect(SITE.themeColor).toBe(resolveToken(tokens, "--tk-bg"));
  });

  it("zgłasza brakujący token", () => {
    expect(() => resolveToken(tokens, "--tk-nie-istnieje")).toThrow();
  });
});
