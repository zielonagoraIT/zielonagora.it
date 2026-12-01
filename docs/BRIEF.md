# Brief: strona zielonagora.it

Wersja 1.0, 1 grudnia 2026. Właściciel: Marcin (GitHub: ProductPope).

## Po co jest ta strona

zielonagora.IT to zielonogórska społeczność ludzi z IT i okolic: biznes, AI, produkt, development, design, growth. Mamy za sobą dwa spotkania i przygotowujemy hackathon „AI dla Zielonej Góry” razem z Centrum Kompetencji AI.

Strona ma trzy zadania:

1. Powiedzieć w 10 sekund, kim jesteśmy i jak dołączyć.
2. Pokazać nadchodzące spotkania (z Luma) i zaprowadzić do zapisów.
3. Być wizytówką hackathonu „AI dla Zielonej Góry”.

Zadanie dodatkowe, równie ważne: **strona jest dowodem**. Zbudowano ją z pomocą Claude Code i będą ją oglądać sceptycy vibecodingu. Jakość ma się bronić sama: testy, dostępność, wydajność, czytelny kod, jawny proces.

## Zakres wersji 1

| Element                             | Opis                                                                                                                                          |
| :---------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| Strona główna                       | Kim jesteśmy, dla kogo, jak dołączyć, najbliższe wydarzenia, zapowiedź hackathonu                                                             |
| Wydarzenia                          | Kalendarz Luma ładowany po kliknięciu + zawsze widoczny link do luma.com/zielonagoraIT                                                        |
| Hackathon `/hackathon`              | Teraz: zapowiedź i „zapisz się na powiadomienia”. Po otwarciu repo `zielonagoraIT/ai-dla-zielonejgory`: treści pobierane z repo automatycznie |
| Kontakt                             | marcin (małpa) zielonagora (kropka) it, chroniony przed botami                                                                                |
| Design System `/design-system`      | Publiczna, żywa dokumentacja kolorów, typografii i komponentów                                                                                |
| Jak powstała ta strona `/o-stronie` | Jawny opis procesu: AI, testy, decyzje (ADR), jak zgłosić poprawkę                                                                            |
| Stopka                              | Licencja MIT, link do repo, polityka prywatności (krótka, bo nie zbieramy danych)                                                             |

Poza zakresem wersji 1: wersja angielska (kod przygotowany, treści później), archiwum nagrań, newsletter w osobnym narzędziu, LinkedIn.

## Decyzje

| Obszar                | Decyzja                                                                                |
| :-------------------- | :------------------------------------------------------------------------------------- |
| Repo                  | `zielonagoraIT/zielonagora.it`, publiczne, licencja MIT                                |
| Kto merguje           | Tylko Marcin (CODEOWNERS + ochrona gałęzi `main`)                                      |
| Technologia           | Astro (statyczna strona), TypeScript                                                   |
| Hosting               | Vercel, prywatne konto Marcina, plan Hobby (darmowy)                                   |
| Język                 | Polski; struktura gotowa na angielski                                                  |
| Treści o wydarzeniach | Luma (luma.com/zielonagoraIT)                                                          |
| Treści o hackathonie  | Repo `ai-dla-zielonejgory`, pobierane przy budowaniu strony, gdy repo będzie publiczne |
| Analityka             | Vercel Web Analytics, bez cookies, bez banera zgód                                     |
| Transparentność AI    | Pełna jawność: CLAUDE.md w repo, zapis decyzji, opis procesu na stronie                |
| Discord               | Przycisk pojawia się automatycznie po wpisaniu linku w konfiguracji                    |
| Domena                | U Marcina, podpięcie do Vercela robi Marcin                                            |

## Koszt utrzymania: 0 zł miesięcznie

- Vercel Hobby: darmowy dla projektów niekomercyjnych. Po pojawieniu się płatnych partnerów przenosimy się na Cloudflare Pages lub GitHub Pages (Astro przenosi się bez zmian w kodzie).
- GitHub: publiczne repo, automatyczne testy i ochrona gałęzi za darmo.
- Vercel Web Analytics: 50 000 zdarzeń miesięcznie w cenie, po przekroczeniu zbieranie się wstrzymuje, bez opłat.
- Luma: darmowa, także subskrypcja kalendarza jako tymczasowy newsletter.
- Font wgrany na serwer strony (bez Google Fonts).
- Jedyny koszt: odnowienie domeny.

## Identyfikacja wizualna

- Logo: wordmark „zielonagora.it”, odtworzony w kodzie jako tekst (nie obrazek). Ostry w każdym rozmiarze, czytelny dla czytników ekranu, łatwy do zmiany. Z tego samego źródła generujemy favicon i grafikę do udostępniania.
- Krój pisma: **Roboto Slab, grubość 400** (potwierdzone porównaniem z plikiem logo, zgodność praktycznie co do piksela). Licencja otwarta, wgrywamy lokalnie przez paczkę `@fontsource/roboto-slab`.
- Kolor główny: zielony `#35FF65` (odczytany z pliku logo).
- Tło: czarne `#010201` (odczytane z logo).
- Strona jest ciemna z założenia. Zieleń `#35FF65` na czarnym ma bardzo wysoki kontrast, ale **na białym tle nie spełnia WCAG**. Zasada Design Systemu: jasnozielony tylko na ciemnym tle; na jasnym tle (jeśli kiedyś powstanie jasny motyw) używamy ciemniejszego odcienia zieleni, sprawdzonego narzędziem do kontrastu.

## Jakość (to, co zobaczą sceptycy)

- **WCAG 2.2 poziom AA jako minimum**, sprawdzane automatycznie przy każdym zgłoszeniu i ręcznie przed startem (klawiatura, czytnik ekranu, powiększenie 200%, ograniczony ruch).
- Lighthouse: 100 w dostępności, minimum 95 w pozostałych kategoriach, pilnowane przy każdym zgłoszeniu.
- Testy jednostkowe, testy całych ścieżek w przeglądarce, testy dostępności, sprawdzanie typów, formatowania i martwych linków.
- Każde zgłoszenie dostaje podgląd na Vercelu.
- Zapis ważnych decyzji w `docs/adr/`.
- CONTRIBUTING, Code of Conduct, SECURITY, szablony zgłoszeń.

## Ochrona maila

Adres nie występuje w kodzie HTML w jawnej postaci. Jest składany w przeglądarce, a link działa normalnie dla ludzi i czytników ekranu. Bez JavaScriptu widoczna jest czytelna wersja zastępcza („marcin (małpa) zielonagora (kropka) it”). Nie jest to ochrona stuprocentowa, ale odcina większość automatów.

## Otwarte sprawy

- Link do Discorda (po założeniu serwera).
- Termin otwarcia repo hackathonu.
- Narzędzie do newslettera (na razie subskrypcja Luma).
- Teksty: szkic w `TRESCI.md` do akceptacji Marcina.
