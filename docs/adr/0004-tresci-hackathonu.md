# 0004. Treść /hackathon: README z repo hackathonu, pobierane przy buildzie

- Status: przyjęta
- Data: 2026-12-01

## Kontekst

Hackathon „AI dla Zielonej Góry” jest planowany publicznie w repozytorium `zielonagoraIT/ai-dla-zielonejgory`. Na razie repo jest prywatne. Strona `/hackathon` ma pokazywać aktualne informacje bez ręcznego przepisywania ich z repo do kodu strony.

Wymagania (CLAUDE.md): treść pobierana przy buildzie przez publiczne API GitHuba; gdy repo jest niedostępne, build NIE może się wywrócić i strona pokazuje wersję „wkrótce” z `docs/TRESCI.md`; po otwarciu repo przebudowę wyzwala Deploy Hook Vercela.

## Decyzja

1. **Źródło: `README.md` repo hackathonu** pobrany z `GET /repos/{repo}/readme` (nagłówek `Accept: application/vnd.github.raw`). Kod: `src/lib/hackathon.ts`.
2. **Bez tokena GitHuba, celowo.** Dopóki repo jest prywatne, API odpowiada 404 i strona pokazuje wersję „wkrótce”. Z tokenem build mógłby przez pomyłkę opublikować prywatną treść. Limit 60 zapytań na godzinę bez tokena wystarcza (jedno zapytanie na build).
3. **Każdy problem = wersja „wkrótce”**: 404, błąd sieci, limit API (403), pusty plik. Funkcja nigdy nie rzuca błędem.
4. **Markdown → HTML standardowym zestawem unified**: `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-stringify`. Nie użyliśmy `@astrojs/markdown-remark`, bo jego opcje wtyczek są oznaczone jako przestarzałe.
5. **Bezpieczeństwo treści**: surowy HTML z README jest odrzucany (`remark-rehype` domyślnie), a wynik przechodzi przez `rehype-sanitize` z białą listą GitHuba (bez skryptów, styli, iframe, linków `javascript:`). Pokrywają to testy w `tests/unit/hackathon.test.ts`.
6. **Dopasowanie do strony**: nagłówki README schodzą o poziom (strona ma własne h1), ścieżki względne prowadzą do plików w repo na GitHubie, tabele dostają `tabindex="0"` (przewijane z klawiatury).

## Konsekwencje

- Organizatorzy hackathonu edytują jeden plik (README) i nie muszą dotykać kodu strony.
- Treść na stronie jest tak świeża jak ostatni build. **Do zrobienia po otwarciu repo:** akcja GitHub w repo hackathonu wywołująca Deploy Hook Vercela przy zmianie README (adres hooka w sekretach GitHuba, nigdy w kodzie).
- Obrazki z README ładują się z `raw.githubusercontent.com`. Polityka CSP (etap 5) musi to dopuścić w `img-src`, jeśli README będzie zawierać obrazki.
- Strona pokazuje tylko README. Jeśli kiedyś potrzebna będzie bogatsza struktura (np. harmonogram jako dane), wrócimy do tej decyzji.
