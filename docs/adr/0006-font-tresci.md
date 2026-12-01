# 0006. Roboto Slab także dla treści (jeden krój pisma)

- Status: przyjęta
- Data: 2026-12-01

## Kontekst

Logo to tekst „zielonagora.it” w Roboto Slab 400. CLAUDE.md zostawił otwartą decyzję, czy treść ma być w Roboto Slab, czy w bezszeryfowym Roboto, po sprawdzeniu czytelności dłuższego tekstu.

Kryteria: czytelność na ciemnym tle przy rozmiarze min. 16 px, spójność z logo, wydajność (każdy krój to dodatkowe pliki do pobrania), obsługa polskich znaków.

## Decyzja

Jeden krój: **Roboto Slab, 400 i 700**, dla nagłówków i treści. Wgrany lokalnie z `@fontsource/roboto-slab`, tylko zestawy `latin` i `latin-ext` (polskie znaki).

Uzasadnienie:

- Teksty na stronie są krótkie (akapity, listy, karty), a nie wielostronicowe artykuły. Szeryfy szczelinowe Roboto Slab mają dużą wysokość małych liter i otwarte kształty, dobrze czytelne na ekranie w rozmiarze 16 px i większym.
- Spójność: strona „brzmi” jak logo.
- Wydajność: 4 pliki WOFF2 (2 grubości × 2 zestawy znaków, łącznie ok. 46 kB) zamiast 8 przy dwóch krojach. Lighthouse: wydajność 96 do 100 na wszystkich stronach.
- Wygodna długość linii (`--tk-measure: 65ch`) i interlinia 1.6 ograniczają zmęczenie przy dłuższym czytaniu.

## Konsekwencje

- Zmiana kroju treści to zmiana jednego tokenu (`--tk-font-body` w `tokens.css`) i dodanie paczki `@fontsource/roboto`.
- Jeśli treść hackathonu (README z GitHuba) okaże się długa i ręczny przegląd lub opinie użytkowników wskażą problem z czytelnością, wracamy do tej decyzji.
