# 0005. Hosting na Vercel Hobby, koszt 0 zł miesięcznie

- Status: przyjęta
- Data: 2026-12-01

## Kontekst

Społeczność nie ma budżetu. Jedyny akceptowalny stały koszt to odnowienie domeny. Potrzebujemy: hostingu strony statycznej z HTTPS, własnych nagłówków bezpieczeństwa, podglądu każdego pull requesta i statystyk odwiedzin bez cookies (bez banera zgód).

## Decyzja

| Usługa                                                             | Plan                                                                                            | Koszt                        |
| :----------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- | :--------------------------- |
| Vercel (hosting, podglądy PR, nagłówki z `vercel.json`)            | Hobby, prywatne konto właściciela                                                               | 0 zł (projekt niekomercyjny) |
| Vercel Web Analytics                                               | w cenie planu, 50 000 zdarzeń miesięcznie; po przekroczeniu zbieranie się wstrzymuje, bez opłat | 0 zł                         |
| GitHub (repozytorium, Actions, ochrona gałęzi, Dependabot, CodeQL) | publiczne repo                                                                                  | 0 zł                         |
| Luma (wydarzenia, kanał iCal)                                      | darmowy                                                                                         | 0 zł                         |
| Fonty                                                              | wgrane do strony (`@fontsource`), bez Google Fonts                                              | 0 zł                         |

Konfiguracja hostingu w całości w `vercel.json` (czyste adresy, nagłówki bezpieczeństwa, cache). Strona jest statyczna, bez adaptera Vercela w kodzie. Statystyki włączają się tylko przy budowaniu na Vercelu.

## Konsekwencje

- Koszt: tylko domena.
- Plan Hobby jest przeznaczony dla projektów niekomercyjnych. **Gdy pojawią się płatni partnerzy**, przenosimy się na Cloudflare Pages albo GitHub Pages. Kod się nie zmienia; trzeba przenieść nagłówki z `vercel.json` do formatu nowego dostawcy (np. `_headers` w Cloudflare) i zastąpić Vercel Web Analytics innym narzędziem bez cookies.
- Nagłówki bezpieczeństwa są testowane w Playwright (`tests/e2e/csp.spec.ts`) na podstawie `vercel.json`, więc błąd w CSP wyjdzie przed wdrożeniem.
- Zależność od jednego konta osobistego: dostęp do Vercela ma właściciel. Repozytorium i cała konfiguracja są w GitHubie, więc odtworzenie hostingu na innym koncie to kilka minut.
