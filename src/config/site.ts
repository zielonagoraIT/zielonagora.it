/**
 * Jedno miejsce na linki i ustawienia strony.
 * Pusty string = element się nie wyświetla (np. przycisk Discorda).
 */
export const SITE = {
  url: "https://zielonagora.it",
  repoUrl: "https://github.com/zielonagoraIT/zielonagora.it",
  /** Repo hackathonu. Treść /hackathon to jego README, gdy repo jest publiczne. */
  hackathonRepo: "zielonagoraIT/ai-dla-zielonejgory",
  lumaUrl: "https://luma.com/zielonagoraIT",
  lumaPrivacyUrl: "https://luma.com/privacy-policy",
  /** ID kalendarza Luma (z kodu strony luma.com/zielonagoraIT). Służy do kanału iCal i osadzenia. */
  lumaCalendarId: "cal-6ydonZVaVn7A47L",
  // `as string`: wartość może być pusta (wtedy przycisk i ikona Discorda się nie renderują)
  discordUrl: "https://discord.gg/XEVzUh9hnn" as string,
  /** Tymczasowo: wszystkie przyciski Discorda zamiast linku pokazują tooltip „Coming Soon”. */
  discordComingSoon: true as boolean,
  /**
   * Adres kontaktowy w częściach. Pełny adres składa przeglądarka (src/lib/email.ts),
   * dzięki czemu nie pojawia się w zbudowanym HTML.
   */
  contactEmail: { user: "marcin", domain: "zielonagora", tld: "it" },
  /** Kolor paska przeglądarki (meta theme-color). Test pilnuje zgodności z --tk-bg. */
  themeColor: "#010201",
} as const;
