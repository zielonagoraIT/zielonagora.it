# 0002. Zwykły CSS z tokenami zamiast Tailwinda

- Status: przyjęta
- Data: 2026-12-01

## Kontekst

Strona ma publiczny, czytelny Design System (`/design-system`). Ma go rozumieć każdy, kto otworzy repozytorium, także osoby bez doświadczenia z konkretnym frameworkiem CSS. Każda para kolorów musi mieć automatyczny test kontrastu WCAG.

## Decyzja

Zwykły CSS:

- **Tokeny w custom properties** w jednym pliku: `src/styles/tokens.css`. Dwie warstwy: prymitywy (`--p-*`, surowe wartości, tylko w tym pliku) i tokeny semantyczne (`--tk-*`, role takie jak „tekst”, „tło”, „akcent”), których używają komponenty.
- **Style w komponentach** (`<style>` w plikach `.astro`, automatycznie ograniczone do komponentu).
- **Test kontrastu czyta `tokens.css`** i sprawdza pary z `src/styles/contrast-pairs.ts` algorytmem WCAG. Strona `/design-system` pokazuje te same wartości, czytane z tego samego pliku.
- Ograniczony ruch obsłużony w jednym miejscu: czasy animacji to tokeny, które przy `prefers-reduced-motion` mają wartość 0.

## Konsekwencje

- Design System jest czytelny bez znajomości dodatkowej składni. Wartość koloru zmienia się w jednym miejscu, a test od razu mówi, czy zmiana jest dostępna.
- Brak zależności i kroku budowania dla CSS.
- Dyscyplinę (tylko tokeny, bez wartości wpisanych na sztywno) pilnuje przegląd kodu i opis w CONTRIBUTING, a nie narzędzie. Lint dla CSS można dodać później, jeśli zajdzie potrzeba.
