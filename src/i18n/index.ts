import { pl, type Dictionary } from "./pl";

const dictionaries: Record<string, Dictionary> = { pl };

/** Słownik dla języka z routingu Astro (Astro.currentLocale). Domyślnie polski. */
export function getDictionary(locale: string | undefined): Dictionary {
  return dictionaries[locale ?? "pl"] ?? pl;
}
