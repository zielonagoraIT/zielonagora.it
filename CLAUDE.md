# CLAUDE.md: instrukcje dla Claude Code w repozytorium zielonagora.it

Ten plik jest publiczny celowo. Pokazuje, jakie zasady dostaje AI pracujące nad tą stroną. Pełny kontekst projektu: `docs/BRIEF.md`. Teksty: `docs/TRESCI.md`.

## Kontekst

- Strona społeczności zielonagora.IT (Zielona Góra). Repo: `zielonagoraIT/zielonagora.it`, licencja MIT.
- Oglądają ją sceptycy kodu pisanego z pomocą AI. Każda zmiana ma być na poziomie, który obroni się w code review doświadczonego frontendowca.
- Właściciel i jedyna osoba mergująca: Marcin (`@ProductPope`). Marcin nie jest programistą: wyjaśniaj decyzje prostym językiem, bez żargonu, i zawsze mów, co ma kliknąć lub sprawdzić.
- W tekstach dla ludzi nie używaj długich myślników (em-dash).

## Stos technologiczny

- Astro (najnowsza stabilna wersja), wyjście statyczne, TypeScript w trybie `strict`.
- Bez frameworka UI po stronie przeglądarki. JavaScript tylko tam, gdzie jest konieczny (ochrona maila, ładowanie kalendarza Luma po kliknięciu). Strona musi działać bez JS.
- Style: zwykły CSS z tokenami w custom properties (`src/styles/tokens.css`). Bez Tailwinda, żeby Design System był czytelny dla każdego.
- Fonty: `@fontsource/roboto-slab` (400, 700) lokalnie. Treść: Roboto Slab lub `@fontsource/roboto`, decyzja do ADR po sprawdzeniu czytelności długiego tekstu. Zero Google Fonts i zewnętrznych CDN.
- Hosting: Vercel (Hobby). Analityka: `@vercel/analytics` (bez cookies). Opcjonalnie `@vercel/speed-insights`.
- Menedżer paczek: pnpm. Node: wersja LTS zapisana w `.nvmrc` i `engines`.

## Design System

- Logo to tekst „zielonagora.it” w Roboto Slab 400, kolor `#35FF65` na `#010201`. Komponent `<Wordmark />` z `aria-label`, nigdy obrazek.
- Tokeny: kolory, typografia (skala płynna `clamp()`), odstępy, promienie, cienie, czasy animacji, fokus.
- Zasada kontrastu: `#35FF65` tylko na ciemnym tle. Każda para kolorów tekst/tło w tokenach ma test kontrastu (min. 4.5:1 dla tekstu, 3:1 dla elementów UI i fokusu). Test w Vitest, liczony algorytmem WCAG.
- Komponenty w `src/components/`, każdy z wariantami opisanymi na stronie `/design-system` (żywa dokumentacja, generowana z tych samych komponentów).
- Widoczny, wyraźny fokus na wszystkim, co klikalne. `prefers-reduced-motion` szanowane wszędzie.

## Dostępność (priorytet nr 1)

- Cel: WCAG 2.2 AA bez wyjątków. Błąd dostępności = błąd krytyczny.
- Semantyczny HTML, jedna `h1` na stronę, logiczna kolejność nagłówków, landmarki, link „Przejdź do treści”.
- `lang="pl"`, sensowne `title` i opisy, alternatywy dla wszystkich niedekoracyjnych grafik.
- Obsługa w pełni z klawiatury, cele dotykowe min. 24x24 px, poprawne działanie przy powiększeniu 200% i szerokości 320 px.
- Kalendarz Luma: najpierw dostępna lista z linkiem, iframe dopiero po kliknięciu przycisku, z atrybutem `title`.
- Testy: `@axe-core/playwright` na każdej stronie, plus testy nawigacji klawiaturą w Playwright.

## Ochrona maila

Adres kontaktowy (marcin (małpa) zielonagora (kropka) it) nie może wystąpić w zbudowanym HTML w jawnej postaci (ani jako tekst, ani w `mailto:`). Składaj go w przeglądarce z części. Bez JS pokazuj wersję tekstową „marcin (małpa) zielonagora (kropka) it”. Test: po buildzie przeszukaj `dist/` i upewnij się, że adresu tam nie ma.

## Treści

- Wydarzenia: Luma (`https://luma.com/zielonagoraIT`). Najpierw sprawdź, czy Luma udostępnia darmowo publiczny kanał wydarzeń (np. iCal). Jeśli tak, pobieraj go przy buildzie i renderuj własną, dostępną listę; iframe zostaje jako dodatek. Jeśli nie, tylko lista linków + iframe po kliknięciu. Opisz decyzję w ADR. Nic płatnego.
- Hackathon: repo `zielonagoraIT/ai-dla-zielonejgory`, na razie prywatne. Pobieraj treści przy buildzie przez publiczne API GitHuba. Gdy repo jest niedostępne, build NIE może się wywrócić: pokaż wersję „wkrótce” z `docs/TRESCI.md`. Po otwarciu repo przebudowę wyzwala Deploy Hook Vercela wywoływany z akcji w repo hackathonu.
- Konfiguracja w jednym pliku `src/config/site.ts` (linki, Discord). Pusty link do Discorda = przycisk się nie renderuje.
- i18n: routing Astro z polskim jako domyślnym (bez prefiksu), wszystkie teksty interfejsu w słowniku `src/i18n/pl.ts`, gotowe na `en`.

## Jakość i automatyzacja

Każdy PR musi przejść (GitHub Actions, wymagane checki):

1. `astro check` (typy) i ESLint, Prettier w trybie sprawdzania.
2. Vitest (logika, tokeny kontrastu, składanie maila, parsowanie treści z GitHuba i Luma).
3. Build + test „brak maila w `dist/`” + sprawdzenie martwych linków wewnętrznych.
4. Playwright: kluczowe ścieżki, axe na każdej stronie, nawigacja klawiaturą.
5. Lighthouse CI z budżetami: dostępność 100, pozostałe min. 95.

Dodatkowo: podgląd Vercel dla każdego PR, Dependabot (cotygodniowo, zgrupowane), CodeQL.

## Repo i proces

- Gałąź `main` chroniona rulesetem: tylko przez PR, wymagane wszystkie checki, wymagana akceptacja code ownera, `CODEOWNERS`: `* @ProductPope`. Bez bezpośrednich pushy.
- Conventional Commits. Małe, czytelne PR-y z opisem „co i dlaczego”.
- Pliki społeczności: README (z sekcją „Jak ta strona powstała”), CONTRIBUTING (jak uruchomić lokalnie w 3 krokach), CODE_OF_CONDUCT (Contributor Covenant), SECURITY, szablony issue i PR, etykieta `good first issue`.
- Decyzje architektoniczne w `docs/adr/NNNN-tytul.md` (kontekst, decyzja, konsekwencje). Pierwsze ADR: wybór Astro, brak Tailwinda, strategia Luma, strategia treści hackathonu, hosting i zerowy koszt.
- Nagłówki bezpieczeństwa w `vercel.json` (CSP, HSTS, Referrer-Policy, Permissions-Policy). CSP ma dopuszczać tylko Lumę w iframe i analitykę Vercela.
- Nigdy nie commituj sekretów. Deploy Hook trzymaj w sekretach GitHuba.

## Kolejność prac

Etapy bez terminów. Każdy kończy się działającą, przetestowaną wersją, więc można przejść przez wszystkie jednego dnia albo rozłożyć je w czasie.

1. Szkielet Astro, tokeny, fonty, Wordmark, layout, CI z pierwszymi testami.
2. Strona główna z tekstami z `docs/TRESCI.md`, komponent maila, konfiguracja.
3. Luma: sprawdzenie darmowego kanału, lista + iframe po kliknięciu.
4. `/hackathon` z bezpiecznym fallbackiem, `/o-stronie`, `/design-system`, polityka prywatności.
5. Pełne testy, Lighthouse, nagłówki bezpieczeństwa, ręczny przegląd dostępności z checklistą, favicon i grafika OG z wordmarku.
6. Pliki społeczności, ADR-y, ochrona `main`, podpięcie Vercela i domeny (Marcin), otwarcie repo.

Po każdym etapie: podsumuj Marcinowi prostym językiem, co powstało i co ma sprawdzić na podglądzie.
