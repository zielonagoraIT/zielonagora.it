# Wdrożenie i uruchomienie repozytorium

Instrukcja dla właściciela (Marcin). Kroki wymagające konta Vercela, domeny albo uprawnień administratora organizacji na GitHubie. Kolejność ma znaczenie.

## 1. Vercel: podpięcie repozytorium

1. [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → `zielonagoraIT/zielonagora.it`. Jeśli repo nie jest widoczne: **Adjust GitHub App Permissions** i dodaj do niego dostęp.
2. Framework: Vercel sam rozpozna **Astro**. Nic nie zmieniaj (build: `pnpm build`, katalog: `dist`).
3. **Deploy**. Po minucie strona działa pod adresem `*.vercel.app`.
4. **Settings → Analytics → Enable** (Web Analytics, plan Hobby).
5. **Settings → General → Node.js Version**: `24.x` (zgodnie z `.nvmrc`).

Sprawdź na adresie `*.vercel.app`: wszystkie strony, czy w zakładce przeglądarki jest ikona „z”, a w narzędziach deweloperskich (F12 → Network → dokument → Response Headers) nagłówek `content-security-policy`.

## 2. Domena

1. Vercel → projekt → **Settings → Domains → Add**: `zielonagora.it` oraz `www.zielonagora.it` (Vercel zaproponuje przekierowanie `www` → bez `www`, zaakceptuj).
2. U rejestratora domeny ustaw rekordy DNS, które pokaże Vercel (zwykle `A` dla `zielonagora.it` i `CNAME` dla `www`).
3. Po kilku minutach do kilku godzin Vercel pokaże „Valid Configuration”, a certyfikat HTTPS wystawi się sam.

## 3. Codzienna przebudowa (świeża lista spotkań)

1. Vercel → **Settings → Git → Deploy Hooks**: nazwa `codzienna-przebudowa`, gałąź `main` → **Create Hook**. Skopiuj adres.
2. GitHub → repo → **Settings → Secrets and variables → Actions → New repository secret**: nazwa `VERCEL_DEPLOY_HOOK`, wartość: skopiowany adres.
3. GitHub → **Actions → Codzienna przebudowa → Run workflow**, żeby sprawdzić. W Vercelu powinien pojawić się nowy deploy.

Adres hooka to sekret: każdy, kto go zna, może wywołać przebudowę. Nigdy nie wklejaj go do kodu ani zgłoszeń.

## 4. Otwarcie repozytorium i ochrona `main`

Reguły ochrony gałęzi (rulesets) w darmowej organizacji działają tylko dla repozytoriów publicznych, dlatego najpierw otwarcie.

1. Upewnij się, że wszystkie sprawdzenia w **Actions** są zielone na `main`.
2. **Settings → General → Danger Zone → Change visibility → Public**.
3. **Settings → Code security**: włącz **Private vulnerability reporting**, **Dependabot alerts** i **Dependabot security updates**.
4. Ochrona `main`: dwie reguły z `docs/szablony/`:
   - `ruleset-main-pr-i-testy.json`: zmiany tylko przez PR, wszystkie testy muszą przejść, bez nadpisywania historii. Bez wyjątków, także dla Ciebie.
   - `ruleset-main-akceptacja.json`: każdy PR wymaga akceptacji code ownera (`.github/CODEOWNERS`). Ty jako administrator możesz zmergować własny PR bez akceptacji (GitHub nie pozwala zatwierdzić własnego PR), ale testy z pierwszej reguły nadal obowiązują.

   Import: **Settings → Rules → Rulesets → New ruleset → Import a ruleset** i wskaż plik. Albo w terminalu:

   ```sh
   gh api repos/zielonagoraIT/zielonagora.it/rulesets --method POST --input docs/szablony/ruleset-main-pr-i-testy.json
   gh api repos/zielonagoraIT/zielonagora.it/rulesets --method POST --input docs/szablony/ruleset-main-akceptacja.json
   ```

5. Etykiety zgłoszeń: `a11y` (dostępność), `pomysł`. Etykieta `good first issue` istnieje domyślnie.

## 5. Repo hackathonu (gdy zostanie otwarte)

1. Skopiuj `docs/szablony/hackathon-przebuduj-strone.yml` do repo `ai-dla-zielonejgory` jako `.github/workflows/przebuduj-strone.yml`.
2. Dodaj tam ten sam sekret `VERCEL_DEPLOY_HOOK`.
3. Zmień widoczność repo hackathonu na publiczną i uruchom przebudowę strony. `/hackathon` pokaże README zamiast wersji „wkrótce”.

## 6. Przed ogłoszeniem

- [ ] Przejdź [ręczną listę kontrolną dostępności](checklista-dostepnosci.md) na docelowej domenie.
- [ ] Sprawdź podgląd linku (np. wklej `https://zielonagora.it` w wiadomość na Discordzie): powinna pojawić się grafika z logo.
