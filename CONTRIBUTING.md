# Jak pomóc

Dzięki, że chcesz coś poprawić! Każda pomoc się liczy: zgłoszenie literówki, pomysł, poprawka dostępności albo nowa funkcja.

## Uruchom stronę lokalnie w 3 krokach

Potrzebujesz [Node.js](https://nodejs.org) w wersji 24 lub nowszej (wersja jest w pliku `.nvmrc`) i [git](https://git-scm.com).

1. **Pobierz kod i włącz pnpm**

   ```sh
   git clone https://github.com/zielonagoraIT/zielonagora.it.git
   cd zielonagora.it
   corepack enable
   ```

   Jeśli `corepack enable` zgłosi błąd, zainstaluj pnpm inaczej: `npm install -g pnpm`.

2. **Zainstaluj zależności**

   ```sh
   pnpm install
   ```

3. **Uruchom**

   ```sh
   pnpm dev
   ```

   Strona działa pod adresem http://localhost:4321 i odświeża się sama po każdej zmianie.

## Zanim wyślesz pull request

Uruchom to samo, co sprawdzi GitHub:

```sh
pnpm check && pnpm lint && pnpm format:check && pnpm test
pnpm build && pnpm check:links && pnpm check:email
pnpm exec playwright install chromium   # tylko za pierwszym razem
pnpm test:e2e
```

`pnpm format` poprawi formatowanie za Ciebie.

## Zasady

- **Dostępność jest priorytetem nr 1.** Cel: WCAG 2.2 AA bez wyjątków. Błąd dostępności traktujemy jak błąd krytyczny. Każdy nowy element klikalny musi działać z klawiatury i mieć widoczny fokus.
- **Kolory i rozmiary tylko z tokenów** (`src/styles/tokens.css`, zmienne `--tk-*`), nigdy wpisane na sztywno. Nowa para kolorów tekst/tło trafia do `src/styles/contrast-pairs.ts`, a test sprawdzi kontrast.
- **Teksty w słowniku** `src/i18n/pl.ts`, nie bezpośrednio w komponentach (strona jest gotowa na wersję angielską).
- **Małe pull requesty** z opisem „co i dlaczego”. Tytuły commitów i PR według [Conventional Commits](https://www.conventionalcommits.org/pl/v1.0.0/), np. `fix: kontrast linku w stopce`, `feat: lista prelegentów`.
- **Ważna decyzja techniczna = nowy ADR** w `docs/adr/` (kontekst, decyzja, konsekwencje). Wzoruj się na istniejących.
- Kod z pomocą AI jest mile widziany, ale **odpowiadasz za każdą linijkę**: przeczytaj ją i zrozum, zanim wyślesz.

## Od czego zacząć

Zgłoszenia z etykietą [`good first issue`](https://github.com/zielonagoraIT/zielonagora.it/labels/good%20first%20issue) są dobre na początek. Masz pytanie? Napisz w zgłoszeniu albo na Discordzie społeczności.

Uczestnicząc w projekcie, akceptujesz [Kodeks postępowania](CODE_OF_CONDUCT.md).
