import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** Szerokość i wysokość z nagłówka PNG (chunk IHDR). */
function pngSize(path: string): [number, number] {
  const png = readFileSync(path);
  expect(png.subarray(1, 4).toString("ascii")).toBe("PNG");
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
}

describe("favicon i grafika OG (pnpm brand:generate)", () => {
  it("og.png ma wymiary zalecane przez Open Graph: 1200×630", () => {
    expect(pngSize("public/og.png")).toEqual([1200, 630]);
  });

  it("ikony mają właściwe rozmiary", () => {
    expect(pngSize("public/favicon-32.png")).toEqual([32, 32]);
    expect(pngSize("public/apple-touch-icon.png")).toEqual([180, 180]);
  });

  it("favicon.svg to kształty, nie tekst (nie zależy od fontu)", () => {
    const svg = readFileSync("public/favicon.svg", "utf8");
    expect(svg).toMatch(/^<svg/);
    expect(svg).toContain("<path");
    expect(svg).not.toContain("<text");
  });
});
