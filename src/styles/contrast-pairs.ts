/**
 * Pary kolorów, które faktycznie występują na stronie.
 * Każda jest sprawdzana testem; strona /design-system pokazuje wyniki.
 *
 * Progi WCAG 2.2 AA:
 * - 4.5: zwykły tekst (1.4.3)
 * - 3:   elementy interfejsu i wskaźnik fokusu (1.4.11)
 */
export interface ContrastPair {
  foreground: string;
  background: string;
  min: 4.5 | 3;
  usage: string;
}

export const CONTRAST_PAIRS: ContrastPair[] = [
  { foreground: "--tk-text", background: "--tk-bg", min: 4.5, usage: "Tekst na tle strony" },
  { foreground: "--tk-text", background: "--tk-surface", min: 4.5, usage: "Tekst na karcie" },
  { foreground: "--tk-text-muted", background: "--tk-bg", min: 4.5, usage: "Opis na tle strony" },
  { foreground: "--tk-text-muted", background: "--tk-surface", min: 4.5, usage: "Opis na karcie" },
  { foreground: "--tk-link", background: "--tk-bg", min: 4.5, usage: "Link na tle strony" },
  { foreground: "--tk-link", background: "--tk-surface", min: 4.5, usage: "Link na karcie" },
  {
    foreground: "--tk-on-accent",
    background: "--tk-accent",
    min: 4.5,
    usage: "Tekst przycisku głównego",
  },
  { foreground: "--tk-accent", background: "--tk-bg", min: 3, usage: "Przycisk główny na tle" },
  {
    foreground: "--tk-border-strong",
    background: "--tk-bg",
    min: 3,
    usage: "Obrys przycisku drugorzędnego",
  },
  {
    foreground: "--tk-border-strong",
    background: "--tk-surface",
    min: 3,
    usage: "Obrys na karcie",
  },
  { foreground: "--tk-focus", background: "--tk-bg", min: 3, usage: "Ramka fokusu na tle" },
  { foreground: "--tk-focus", background: "--tk-surface", min: 3, usage: "Ramka fokusu na karcie" },
];
