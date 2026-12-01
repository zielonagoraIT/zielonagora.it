/**
 * Generuje favicon i grafikę do udostępniania (OG) z tego samego źródła co logo:
 * font Roboto Slab 400 i kolory z src/styles/tokens.css. Napis zamieniany jest na
 * kształty (ścieżki SVG), więc wygląda tak samo bez zainstalowanego fontu.
 *
 * Uruchom po zmianie kolorów albo tekstów: pnpm brand:generate
 * Wynik (public/*.png, public/favicon.svg) jest commitowany, żeby build nie zależał od tego skryptu.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { parseRootTokens, resolveToken } from "../src/lib/css-tokens.ts";

const tokens = parseRootTokens(readFileSync("src/styles/tokens.css", "utf8"));
const BG = resolveToken(tokens, "--tk-bg");
const ACCENT = resolveToken(tokens, "--tk-accent");
const TEXT = resolveToken(tokens, "--tk-text");

// Font jest podzielony na zestawy znaków (latin, latin-ext). satori nie łączy plików
// o tej samej nazwie, więc latin-ext ma własną nazwę i służy jako zapas dla polskich liter.
const FAMILY = "Roboto Slab, Roboto Slab Ext";
const font = (file: string, name: string, weight: 400 | 700) => ({
  name,
  weight,
  style: "normal" as const,
  data: readFileSync(`node_modules/@fontsource/roboto-slab/files/${file}`),
});
const FONTS = [
  font("roboto-slab-latin-400-normal.woff", "Roboto Slab", 400),
  font("roboto-slab-latin-ext-400-normal.woff", "Roboto Slab Ext", 400),
  font("roboto-slab-latin-700-normal.woff", "Roboto Slab", 700),
  font("roboto-slab-latin-ext-700-normal.woff", "Roboto Slab Ext", 700),
];

type Style = Record<string, string | number>;
interface Node {
  type: string;
  props: { style: Style; children: (Node | string)[] | string };
}
const el = (style: Style, children: Node["props"]["children"]): Node => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

async function toSvg(node: Node, width: number, height: number): Promise<string> {
  // satori przyjmuje drzewo w formacie elementów React; nasz obiekt ma ten sam kształt
  return satori(node as unknown as Parameters<typeof satori>[0], { width, height, fonts: FONTS });
}

function toPng(svg: string, width: number): Buffer {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

// Grafika OG 1200×630: wordmark + opis
const og = el(
  {
    width: "100%",
    height: "100%",
    flexDirection: "column",
    justifyContent: "center",
    padding: "0 96px",
    gap: 24,
    backgroundColor: BG,
    fontFamily: FAMILY,
  },
  [
    el({ color: ACCENT, fontSize: 128, fontWeight: 400, letterSpacing: -1 }, "zielonagora.it"),
    el({ color: TEXT, fontSize: 44, fontWeight: 400 }, "Społeczność technologiczna Zielonej Góry"),
  ],
);
writeFileSync("public/og.png", toPng(await toSvg(og, 1200, 630), 1200));

// Favicon: pierwsza litera wordmarku w kolorze akcentu na tle strony
const icon = (radius: number) =>
  el(
    {
      width: "100%",
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: BG,
      borderRadius: radius,
      color: ACCENT,
      fontFamily: FAMILY,
      fontSize: 52,
      fontWeight: 400,
      lineHeight: 1,
      paddingBottom: 6,
    },
    "z",
  );
const faviconSvg = await toSvg(icon(12), 64, 64);
writeFileSync("public/favicon.svg", faviconSvg);
writeFileSync("public/favicon-32.png", toPng(faviconSvg, 32));
// iOS sam zaokrągla rogi, więc tło na całą powierzchnię
writeFileSync("public/apple-touch-icon.png", toPng(await toSvg(icon(0), 64, 64), 180));

console.log("Wygenerowano: public/og.png, favicon.svg, favicon-32.png, apple-touch-icon.png");
