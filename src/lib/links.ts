/**
 * Linki zewnętrzne otwieramy w nowej karcie (decyzja właściciela strony).
 * Jedno miejsce, które decyduje, co jest „zewnętrzne”.
 */
import { SITE } from "../config/site";

const OWN_HOSTS = new Set([new URL(SITE.url).host, `www.${new URL(SITE.url).host}`]);

/** Adres http(s) poza zielonagora.it. mailto:, kotwice i ścieżki względne nie są zewnętrzne. */
export function isExternal(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  return !OWN_HOSTS.has(new URL(href).host);
}

/**
 * Atrybuty dla linku: nowa karta + rel="noopener" (otwarta strona nie dostaje
 * dostępu do naszej karty przez window.opener). Dla linków wewnętrznych: nic.
 */
export function externalAttrs(href: string): { target?: "_blank"; rel?: "noopener" } {
  return isExternal(href) ? { target: "_blank", rel: "noopener" } : {};
}
