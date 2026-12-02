/**
 * Treść strony /hackathon: README z repozytorium hackathonu, pobierane przy buildzie.
 * Decyzja i jej konsekwencje: docs/adr/0004-tresci-hackathonu.md
 */
import type { Element, ElementContent, Root, RootContent } from "hast";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { getDictionary } from "../i18n";
import { externalAttrs, isExternal } from "./links";

/**
 * Pobiera README przez publiczne API GitHuba.
 *
 * Celowo BEZ tokena: dopóki repo jest prywatne, API zwraca 404 i strona pokazuje
 * wersję „wkrótce”. Z tokenem build mógłby przez pomyłkę opublikować prywatną treść.
 * Nigdy nie rzuca błędem: przy każdym problemie zwraca null.
 */
export async function fetchHackathonReadme(
  repo: string,
  fetchImpl: typeof fetch = fetch,
): Promise<string | null> {
  try {
    const response = await fetchImpl(`https://api.github.com/repos/${repo}/readme`, {
      headers: { Accept: "application/vnd.github.raw", "User-Agent": "zielonagora.it-build" },
      signal: AbortSignal.timeout(10_000),
    });
    if (response.status === 404) {
      console.info(`[hackathon] Repo ${repo} jest prywatne lub nie istnieje: wersja „wkrótce”.`);
      return null;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();
    return markdown.trim() === "" ? null : markdown;
  } catch (error) {
    console.warn(`[hackathon] Nie udało się pobrać README, wersja „wkrótce”: ${String(error)}`);
    return null;
  }
}

/** Zamienia README na bezpieczny HTML gotowy do wstawienia pod h1 strony. */
export async function renderReadme(markdown: string, repo: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    // Surowy HTML z README jest odrzucany (domyślne zachowanie remark-rehype)
    .use(remarkRehype)
    // Biała lista elementów i atrybutów (domyślny, schemat GitHuba): bez skryptów, styli, iframe
    .use(rehypeSanitize)
    .use(() => (tree: Root) => {
      transform(tree, repo);
    })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

/** Pobiera i renderuje. null = pokaż wersję „wkrótce”. */
export async function getHackathonContent(
  repo: string,
  fetchImpl: typeof fetch = fetch,
): Promise<string | null> {
  const markdown = await fetchHackathonReadme(repo, fetchImpl);
  return markdown === null ? null : renderReadme(markdown, repo);
}

function transform(node: Root | RootContent | ElementContent, repo: string): void {
  if (node.type === "element") {
    demoteHeading(node);
    // Szeroka tabela przewija się w poziomie, więc musi być osiągalna z klawiatury (WCAG 2.1.1)
    if (node.tagName === "table") node.properties["tabIndex"] = 0;
    absolutizeUrl(node, "href", `https://github.com/${repo}/blob/HEAD/`);
    absolutizeUrl(node, "src", `https://raw.githubusercontent.com/${repo}/HEAD/`);
    openExternalInNewTab(node);
  }
  if ("children" in node) {
    for (const child of node.children) transform(child, repo);
  }
}

/** Strona ma własne h1, więc nagłówki README schodzą o poziom niżej (h1 → h2 …). */
function demoteHeading(node: Element): void {
  const level = /^h([1-6])$/.exec(node.tagName)?.[1];
  if (level) node.tagName = `h${Math.min(Number(level) + 1, 6)}`;
}

/** Ścieżki względne z README (np. docs/zasady.md) prowadzą do plików w repo na GitHubie. */
function absolutizeUrl(node: Element, attribute: "href" | "src", base: string): void {
  const value = node.properties[attribute];
  if (typeof value !== "string" || value === "") return;
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(value)) return; // bezwzględny, kotwica, //host
  node.properties[attribute] = new URL(value.replace(/^\//, ""), base).href;
}

/** Jak w Link.astro: link zewnętrzny w nowej karcie + dopisek dla czytnika ekranu. */
function openExternalInNewTab(node: Element): void {
  const href = node.properties["href"];
  if (node.tagName !== "a" || typeof href !== "string" || !isExternal(href)) return;
  Object.assign(node.properties, externalAttrs(href));
  node.children.push({
    type: "element",
    tagName: "span",
    properties: { className: ["visually-hidden"] },
    children: [{ type: "text", value: ` ${getDictionary(undefined).a11y.newTab}` }],
  });
}
