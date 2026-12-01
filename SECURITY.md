# Bezpieczeństwo

## Jak zgłosić podatność

**Nie zgłaszaj podatności w publicznym issue.** Zamiast tego:

1. Użyj prywatnego zgłoszenia na GitHubie: zakładka **Security** → **Report a vulnerability** w tym repozytorium, albo
2. napisz na adres **marcin (małpa) zielonagora (kropka) it** z tematem „Bezpieczeństwo zielonagora.it”.

Opisz, co znalazłeś, jak to odtworzyć i jaki może mieć skutek. Odpowiemy w ciągu 7 dni. Po naprawie, jeśli chcesz, podziękujemy Ci publicznie.

## Zakres

Strona jest statyczna: nie ma logowania, formularzy ani bazy danych i nie zbiera danych osobowych. Najbardziej interesują nas:

- obejście polityki bezpieczeństwa treści (CSP) albo wstrzyknięcie kodu, np. przez treść pobieraną z Luma lub z README hackathonu,
- podatne zależności, których nie wyłapał Dependabot,
- błędy w konfiguracji nagłówków (`vercel.json`) i automatyzacji (`.github/workflows/`).

## Wspierane wersje

Wspieramy tylko aktualną wersję strony (gałąź `main`).
