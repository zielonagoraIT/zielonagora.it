import { describe, expect, it } from "vitest";
import { contrastRatio, parseHex, relativeLuminance } from "../../src/lib/contrast";

describe("parseHex", () => {
  it("czyta pełny i skrócony zapis", () => {
    expect(parseHex("#35FF65")).toEqual([0x35, 0xff, 0x65]);
    expect(parseHex("#fff")).toEqual([255, 255, 255]);
  });

  it("odrzuca nieprawidłowy kolor", () => {
    expect(() => parseHex("green")).toThrow();
    expect(() => parseHex("#12345")).toThrow();
  });
});

describe("contrastRatio (wartości referencyjne WCAG)", () => {
  it("czerń/biel = 21:1", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
  });

  it("ten sam kolor = 1:1", () => {
    expect(contrastRatio("#35ff65", "#35ff65")).toBe(1);
  });

  it("nie zależy od kolejności", () => {
    expect(contrastRatio("#767676", "#fff")).toBe(contrastRatio("#fff", "#767676"));
  });

  it("#767676 na białym to ok. 4.54:1 (znana granica AA)", () => {
    expect(contrastRatio("#767676", "#ffffff")).toBeCloseTo(4.54, 2);
  });

  it("luminancja bieli = 1, czerni = 0", () => {
    expect(relativeLuminance("#ffffff")).toBe(1);
    expect(relativeLuminance("#000000")).toBe(0);
  });
});

describe("zasada z brief: zieleń z logo", () => {
  it("na czarnym tle ma bardzo wysoki kontrast", () => {
    expect(contrastRatio("#35ff65", "#010201")).toBeGreaterThan(14);
  });

  it("na białym tle NIE spełnia WCAG AA (dlatego tylko na ciemnym)", () => {
    expect(contrastRatio("#35ff65", "#ffffff")).toBeLessThan(4.5);
  });
});
