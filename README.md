# zielonagora.it

Strona społeczności **zielonagora.IT**: ludzi, którzy robią technologię w Zielonej Górze. Spotkania o AI, produkcie, kodzie, designie i biznesie oraz hackathon „AI dla Zielonej Góry”.

**Strona:** [zielonagora.it](https://zielonagora.it) · **Design System:** [zielonagora.it/design-system](https://zielonagora.it/design-system) · **Spotkania:** [luma.com/zielonagoraIT](https://luma.com/zielonagoraIT)

## Jak ta strona powstała

Tę stronę zbudowaliśmy z pomocą AI ([Claude Code](https://claude.com/claude-code)). Mówimy o tym otwarcie, bo wiemy, że „kod pisany przez AI” budzi wątpliwości. Zamiast przekonywać, pokazujemy:

- **Instrukcje, które dostaje AI**, są w [`CLAUDE.md`](CLAUDE.md). Brief projektu: [`docs/BRIEF.md`](docs/BRIEF.md).
- **Każda decyzja z uzasadnieniem** jest w [`docs/adr/`](docs/adr/) (dlaczego Astro, dlaczego bez Tailwinda, skąd biorą się wydarzenia i treści hackathonu, ile to kosztuje).
- **Każda zmiana przechodzi automatyczne testy**, zanim trafi na stronę (lista niżej). Wyniki widać przy każdym pull requeście.
- **Człowiek zatwierdza każdą zmianę.** Gałąź `main` jest chroniona: tylko przez pull request, z kompletem zielonych testów i akceptacją właściciela. AI proponuje, odpowiedzialność jest nasza.

### Co sprawdza się automatycznie przy każdej zmianie

| Sprawdzenie    | Narzędzie                                            | Co łapie                                                                                                                              |
| :------------- | :--------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| Typy           | `astro check` (TypeScript `strictest`)               | błędy w kodzie, zanim ktoś je zobaczy                                                                                                 |
| Styl kodu      | ESLint (z regułami dostępności `jsx-a11y`), Prettier | niespójności, typowe błędy dostępności w kodzie                                                                                       |
| Logika         | Vitest                                               | kontrast każdej pary kolorów (algorytm WCAG), składanie maila, parsowanie Luma i README hackathonu, warianty stron                    |
| Build          | Astro + skrypty                                      | martwe linki wewnętrzne, adres e-mail jawnie w HTML                                                                                   |
| Przeglądarka   | Playwright + axe                                     | WCAG 2.2 AA na każdej stronie (komputer i ekran 320 px), obsługa klawiaturą, działanie bez JavaScriptu, nagłówki bezpieczeństwa (CSP) |
| Jakość         | Lighthouse CI                                        | dostępność 100, wydajność, dobre praktyki i SEO min. 95                                                                               |
| Bezpieczeństwo | CodeQL, Dependabot                                   | podatności w kodzie i zależnościach                                                                                                   |

Testy automatyczne nie zastąpią człowieka, więc przed startem i po dużych zmianach przechodzimy też [ręczną listę kontrolną dostępności](docs/checklista-dostepnosci.md).

## Technologia

- [Astro](https://astro.build) (strona statyczna), TypeScript w trybie `strictest`.
- Zwykły CSS z tokenami w custom properties ([`src/styles/tokens.css`](src/styles/tokens.css)). Bez Tailwinda i bez frameworka UI w przeglądarce. JavaScript tylko tam, gdzie jest konieczny (mail, kalendarz Luma po kliknięciu, statystyki). Strona działa bez JS.
- Font Roboto Slab wgrany lokalnie. Zero Google Fonts i zewnętrznych CDN.
- Hosting: Vercel (plan Hobby). Statystyki: Vercel Web Analytics (bez cookies). **Koszt: 0 zł miesięcznie** poza domeną.

## Uruchomienie

Zobacz [CONTRIBUTING.md](CONTRIBUTING.md): trzy kroki.

| Polecenie                                        | Co robi                                                       |
| :----------------------------------------------- | :------------------------------------------------------------ |
| `pnpm dev`                                       | serwer deweloperski na http://localhost:4321                  |
| `pnpm build`                                     | buduje stronę do `dist/`                                      |
| `pnpm check` / `pnpm lint` / `pnpm format:check` | typy / ESLint / Prettier                                      |
| `pnpm test`                                      | testy jednostkowe (Vitest)                                    |
| `pnpm test:e2e`                                  | testy w przeglądarce (Playwright, po `pnpm build`)            |
| `pnpm check:links` / `pnpm check:email`          | martwe linki / mail w HTML (po `pnpm build`)                  |
| `pnpm lighthouse`                                | Lighthouse dla wszystkich stron (po `pnpm build`)             |
| `pnpm brand:generate`                            | generuje favicon i grafikę do udostępniania z fontu i tokenów |

## Gdzie co zmienić

| Chcę zmienić…               | Plik                                                                                                           |
| :-------------------------- | :------------------------------------------------------------------------------------------------------------- |
| teksty na stronie           | [`src/i18n/pl.ts`](src/i18n/pl.ts) (źródło: [`docs/TRESCI.md`](docs/TRESCI.md))                                |
| linki (Discord, Luma, repo) | [`src/config/site.ts`](src/config/site.ts)                                                                     |
| kolory, rozmiary, odstępy   | [`src/styles/tokens.css`](src/styles/tokens.css) (test kontrastu pilnuje zmian)                                |
| treść strony hackathonu     | README w repo [`ai-dla-zielonejgory`](https://github.com/zielonagoraIT/ai-dla-zielonejgory) (po jego otwarciu) |
| spotkania                   | [Luma](https://luma.com/zielonagoraIT): strona pobiera je przy każdym buildzie                                 |

## Licencja

Kod: [MIT](LICENSE). Zachowanie w społeczności: [Kodeks postępowania](CODE_OF_CONDUCT.md). Zgłaszanie podatności: [SECURITY.md](SECURITY.md).
