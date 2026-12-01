# 0003. Wydarzenia z Luma: kanał iCal przy buildzie + iframe po kliknięciu

- Status: przyjęta
- Data: 2026-12-01

## Kontekst

Spotkania i zapisy prowadzimy na Luma (`luma.com/zielonagoraIT`). Strona ma pokazywać najbliższe spotkania, ale:

- nie możemy nic płacić (oficjalne API Luma wymaga płatnego planu Luma Plus),
- osadzony kalendarz Luma (iframe) łączy przeglądarkę z zewnętrznym serwisem, ładuje dużo kodu i nie mamy kontroli nad jego dostępnością,
- strona musi działać bez JavaScriptu i spełniać WCAG 2.2 AA.

Sprawdziliśmy, że każdy publiczny kalendarz Luma udostępnia za darmo, bez klucza, kanał iCal (ten sam, którego używa przycisk „Subscribe” do Google Calendar):

```
https://api.lu.ma/ics/get?entity=calendar&id=cal-6ydonZVaVn7A47L
```

Zawiera tytuł, czas (UTC), miejsce i link do strony wydarzenia.

## Decyzja

1. **Osobna podstrona `/kalendarz`** (`src/pages/kalendarz.astro`). Prowadzą do niej menu i przycisk na stronie głównej.
2. **Przy każdym buildzie** pobieramy kanał iCal i renderujemy własną listę nadchodzących spotkań jako zwykły HTML (`src/lib/luma.ts`, `src/components/EventList.astro`). Daty pokazujemy w strefie `Europe/Warsaw`.
3. **Gdy nic nie jest zaplanowane**, nie pokazujemy kalendarza Luma (pokazałby własny pusty stan „No Upcoming Events”). Zamiast tego, w sekcji „Najbliższe spotkanie”, karta z informacją i przyciskiem „Zasubskrybuj kalendarz” (strona kalendarza na Luma). Sekcja „Poprzednie spotkania” (z tego samego kanału iCal, od najnowszego) jest widoczna zawsze, gdy jakieś spotkanie już się odbyło.
4. **Build nigdy się nie wywraca przez Lumę.** Przy błędzie sieci, kodzie HTTP innym niż 2xx albo odpowiedzi, która nie jest plikiem iCal, lista się nie pokazuje, ale przycisk kalendarza Luma zostaje (nie wiemy, czy coś jest zaplanowane).
5. **Iframe Luma tylko po kliknięciu** przycisku „Pokaż kalendarz z Luma” (`src/components/LumaEmbed.astro`). Do tego czasu przeglądarka nie łączy się z luma.com. Iframe ma atrybut `title`, a po załadowaniu fokus przechodzi do niego. Bez JavaScriptu przycisk jest ukryty.
6. Link „Otwórz kalendarz na luma.com/zielonagoraIT” jest zawsze widoczny.

Szczegół techniczny: iCal zawija linie co 75 bajtów, także w środku wielobajtowej litery UTF-8 (np. „ó”). Linie sklejamy na poziomie bajtów, przed dekodowaniem tekstu. Pokrywa to test.

## Konsekwencje

- Zero kosztów, zero cookies i zero zapytań do Luma bez zgody (kliknięcia) użytkownika.
- Lista jest tak świeża jak ostatni build. Nowe wydarzenie w Luma pojawi się po przebudowie strony. **Do zrobienia przy podpinaniu Vercela:** codzienna przebudowa (zaplanowana akcja GitHub wywołująca Deploy Hook), żeby lista odświeżała się sama, a zakończone spotkania znikały.
- Kanał iCal nie jest oficjalnie udokumentowanym API. Jeśli Luma go zmieni, zadziała ścieżka awaryjna (komunikat + link), a testy jednostkowe na zapisanej próbce (`tests/fixtures/luma.ics`) pokażą, co się zmieniło.
- CSP (etap 5) musi dopuścić `https://luma.com` w `frame-src`. Kanał iCal jest pobierany tylko przy buildzie, więc nie wymaga zmian w CSP.
