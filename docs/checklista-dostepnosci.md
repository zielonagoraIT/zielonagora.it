# Ręczny przegląd dostępności (przed startem i po dużych zmianach)

Testy automatyczne (axe, Lighthouse, Playwright) łapią mniej więcej połowę problemów z dostępnością. Resztę sprawdza człowiek. Ta lista zajmuje około 30 minut. Przejdź ją na podglądzie Vercela (albo `pnpm dev`) i zaznacz `[x]`. Każde „nie” to błąd krytyczny: zgłoś go jako issue z etykietą `a11y`.

Strony do sprawdzenia: `/`, `/kalendarz`, `/hackathon`, `/o-stronie`, `/design-system`, `/polityka-prywatnosci`, dowolny zły adres (strona 404).

## 1. Sama klawiatura (odłóż mysz)

- [ ] Pierwszy **Tab** na każdej stronie pokazuje „Przejdź do treści”, a **Enter** przenosi do treści.
- [ ] **Tab** odwiedza każdy link i przycisk, w kolejności czytania (od góry, od lewej).
- [ ] Na każdym elemencie z fokusem widać wyraźną, zieloną ramkę.
- [ ] Nic nie „łapie” fokusu: zawsze da się przejść dalej **Tab** i wrócić **Shift+Tab**.
- [ ] Przycisk „Pokaż kalendarz z Luma” (na `/design-system`, a na `/kalendarz`, gdy są spotkania) działa **Enter** i **spacją**. Po kliknięciu fokus jest w kalendarzu.
- [ ] Na `/design-system` tabelę kontrastu da się przewinąć w bok strzałkami, gdy ma fokus (na wąskim ekranie).

## 2. Czytnik ekranu

Windows: [NVDA](https://www.nvaccess.org/) (darmowy). Mac/iPhone: VoiceOver (wbudowany, Cmd+F5).

- [ ] Logo w nagłówku czyta się jako „zielonagora.it, strona główna, link”.
- [ ] Lista nagłówków (NVDA: **Insert+F7**, potem „Nagłówki”) ma sens: jedna h1 na stronę, potem h2, h3 bez przeskoków.
- [ ] Lista punktów orientacyjnych pokazuje: nagłówek strony (banner), „Menu główne”, treść główną (main), „Informacje o stronie”, stopkę.
- [ ] Ikony Discorda i GitHuba w menu czytają się jako „Discord zielonagora.IT” i „Kod strony na GitHubie”, a nie jako „grafika”.
- [ ] Mail w „Kontakt” czyta się jako adres (link), a nie jako rozbite części.
- [ ] Linki „Zapisz się” / „Szczegóły na Luma” mówią, którego spotkania dotyczą.

## 3. Powiększenie i wąski ekran

- [ ] Powiększenie przeglądarki do **200%** (Ctrl i +): nic się nie ucina, nie nachodzi na siebie i nie trzeba przewijać w bok.
- [ ] Powiększenie do **400%** przy oknie szerokości ok. 1280 px (to odpowiada ekranowi 320 px): cała treść dostępna.
- [ ] Tylko powiększony tekst (Firefox: Widok → Powiększenie → Powiększ tylko tekst, 200%): tekst nie wychodzi poza przyciski i karty.

## 4. Ruch, kolory, tryby systemowe

- [ ] Włącz „ogranicz ruch” (Windows: Ustawienia → Ułatwienia dostępu → Efekty wizualne → Efekty animacji: wyłączone). Przewijanie do kotwic i przejścia kolorów są natychmiastowe.
- [ ] Tryb wysokiego kontrastu Windows (Ustawienia → Ułatwienia dostępu → Motywy kontrastu): przyciski, linki i ramka fokusu są widoczne.
- [ ] Wyłącz JavaScript (w Chrome: Ustawienia witryny → JavaScript): strona działa, mail widać jako „marcin (małpa) zielonagora (kropka) it”, nie ma martwego przycisku kalendarza.

## 5. Telefon

- [ ] Na telefonie wszystkie przyciski i linki łatwo trafić palcem.
- [ ] VoiceOver/TalkBack: przesuwanie palcem w prawo przechodzi przez stronę w sensownej kolejności.

## Wynik

| Data | Kto | Przeglądarka / czytnik | Uwagi |
| :--- | :-- | :--------------------- | :---- |
|      |     |                        |       |
