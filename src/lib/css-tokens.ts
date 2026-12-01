/**
 * Odczyt tokenów z tokens.css, żeby testy i strona /design-system
 * korzystały z tego samego źródła prawdy co style.
 */

/** Zwraca custom properties z pierwszego bloku :root (bez bloków @media). */
export function parseRootTokens(css: string): Map<string, string> {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const rootBlock = /^:root\s*\{([^}]*)\}/m.exec(withoutComments)?.[1] ?? "";
  const tokens = new Map<string, string>();
  for (const [, name, value] of rootBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    if (name && value) tokens.set(name, value.trim());
  }
  return tokens;
}

/** Rozwija var(--x) aż do wartości końcowej. */
export function resolveToken(tokens: Map<string, string>, name: string, depth = 0): string {
  if (depth > 10) throw new Error(`Zapętlone odwołanie w tokenie ${name}`);
  const value = tokens.get(name);
  if (value === undefined) throw new Error(`Brak tokenu ${name}`);
  const reference = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  return reference ? resolveToken(tokens, reference, depth + 1) : value;
}
