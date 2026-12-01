# 0001. Astro jako generator strony statycznej

- Status: przyjęta
- Data: 2026-12-01

## Kontekst

Strona społeczności ma kilka podstron z treścią, prawie zero interakcji i musi:

- działać bez JavaScriptu i spełniać WCAG 2.2 AA,
- osiągać w Lighthouse 100 punktów dostępności i min. 95 w pozostałych kategoriach,
- kosztować 0 zł (darmowy hosting statyczny) i dać się przenieść między dostawcami bez zmian w kodzie,
- pobierać treści z zewnątrz (Luma, GitHub) przy budowaniu, nie w przeglądarce,
- być czytelna dla osób, które ją przeglądają, w tym sceptyków kodu pisanego z pomocą AI.

Rozważaliśmy: Astro, Next.js (eksport statyczny), Eleventy, ręcznie pisany HTML.

## Decyzja

Astro (najnowsza stabilna wersja) z wyjściem statycznym (`output: "static"`), TypeScript w trybie `strictest`, bez adaptera serwerowego i bez frameworka UI w przeglądarce.

- Komponenty `.astro` to HTML z typowanymi właściwościami. Renderują się przy budowaniu, a do przeglądarki trafia czysty HTML i CSS.
- JavaScript wysyłamy tylko tam, gdzie jest konieczny (mail, kalendarz Luma, statystyki), jako osobne pliki (`assetsInlineLimit: 0`), co pozwala na ścisłe CSP.
- Pobieranie danych przy buildzie to zwykłe `await` w komponencie strony.
- Wbudowany routing i18n (polski bez prefiksu, gotowość na `en`).

## Konsekwencje

- Zero kodu frameworka w przeglądarce, wysoka wydajność bez dodatkowej pracy.
- Przeniesienie z Vercela na Cloudflare Pages albo GitHub Pages to zmiana ustawień hostingu, nie kodu (patrz ADR 0005).
- Zmiana treści z Luma albo GitHuba wymaga przebudowy strony (codzienna przebudowa i Deploy Hook, patrz ADR 0003 i 0004).
- Ekosystem Astro rozwija się szybko: aktualizacje przez Dependabota, każda sprawdzona pełnym zestawem testów.
