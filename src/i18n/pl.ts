/**
 * Wszystkie teksty interfejsu po polsku. Źródło: docs/TRESCI.md.
 * Wersja angielska: skopiuj plik jako en.ts i przetłumacz wartości (typ wymusi komplet kluczy).
 */
export const pl = {
  meta: {
    siteName: "zielonagora.it",
    defaultDescription:
      "Społeczność ludzi, którzy robią technologię w Zielonej Górze. Spotkania o AI, produkcie, kodzie, designie i biznesie.",
    ogImageAlt: "Logo zielonagora.it, zielony napis na czarnym tle",
  },
  skipLink: "Przejdź do treści",
  a11y: {
    /** Dopisek dla czytnika ekranu przy linkach otwieranych w nowej karcie. */
    newTab: "(otwiera się w nowej karcie)",
  },
  /** Tooltip przycisku, który jeszcze nic nie robi (np. Discord przed startem). */
  comingSoon: "Coming Soon",
  header: {
    homeLabel: "zielonagora.it, strona główna",
    navLabel: "Menu główne",
    hackathon: "Hackathon",
    calendar: "Kalendarz",
    discord: "Discord zielonagora.IT",
    github: "Kod strony na GitHubie",
  },
  footer: {
    tagline: "zielonagora.IT, społeczność technologiczna Zielonej Góry.",
    meta: "Kod na licencji MIT. Bez cookies.",
    navLabel: "Informacje o stronie",
    about: "Jak powstała ta strona",
    designSystem: "Design System",
    privacyPolicy: "Polityka prywatności",
    github: "GitHub",
    /** Pełna nazwa dla czytnika ekranu. Zaczyna się od widocznego „GitHub” (WCAG 2.5.3). */
    githubLabel: "GitHub, kod strony",
  },
  notFound: {
    title: "Nie ma takiej strony",
    body: "Ten adres nie istnieje albo został przeniesiony.",
    backHome: "Wróć na stronę główną",
  },
  email: {
    /** Wersja widoczna bez JavaScriptu. */
    fallback: "marcin (małpa) zielonagora (kropka) it",
  },
  home: {
    hero: {
      lead: "Społeczność ludzi, którzy robią technologię w Zielonej Górze.",
      body: "Spotykamy się, żeby rozmawiać o AI, produkcie, kodzie, designie i biznesie. Bez sprzedawania, bez sztywnych prezentacji. Jedyny warunek: chcesz pogadać.",
      ctaEvents: "Kalendarz spotkań",
      ctaDiscord: "Dołącz do Discorda",
    },
    audience: {
      title: "Dla kogo",
      body: "Dla każdego, kto pracuje przy tworzeniu produktów cyfrowych albo dopiero chce zacząć: programistki i programiści, product managerowie, projektanci, marketerzy, founderzy, studenci, ludzie z biznesu ciekawi AI. Nie musisz pracować w IT. Musisz być ciekawy.",
    },
    howItWorks: {
      title: "Jak to działa",
      steps: [
        {
          title: "Spotkania na żywo.",
          body: "Raz na jakiś czas widzimy się w Zielonej Górze. Krótka prelekcja, potem dużo rozmów.",
        },
        {
          title: "Projekty robione razem.",
          body: "Pierwszym jest hackathon „AI dla Zielonej Góry”.",
        },
        {
          title: "Wszystko otwarte.",
          body: "Plany, kod tej strony i organizacja hackathonu są publiczne na GitHubie. Możesz zgłosić poprawkę albo pomysł.",
        },
      ],
    },
    hackathon: {
      eyebrow: "Hackathon",
      title: "AI dla Zielonej Góry",
      body: "Szykujemy hackathon, na którym będziemy budować z pomocą AI rozwiązania dla naszego miasta. Organizujemy go razem z Centrum Kompetencji AI, a cały plan powstaje publicznie.",
      cta: "Dowiedz się więcej",
    },
    contact: {
      title: "Kontakt",
      body: "Masz pomysł na temat spotkania, chcesz wystąpić albo pomóc? Napisz:",
    },
  },
  calendar: {
    title: "Kalendarz",
    lead: "Kalendarz spotkań",
    description:
      "Nadchodzące spotkania społeczności zielonagora.IT w Zielonej Górze i zapisy na Luma.",
    body: "Wszystkie wydarzenia i zapisy prowadzimy na Luma.",
    lumaLink: "Otwórz kalendarz na luma.com/zielonagoraIT",
    nextTitle: "Najbliższe spotkanie",
    nextTitlePlural: "Najbliższe spotkania",
    signUp: "Zapisz się",
    noUpcoming:
      "Kolejne spotkanie jest w przygotowaniu. Zasubskrybuj kalendarz na Luma, a powiadomienie o nowym terminie przyjdzie samo.",
    subscribeCta: "Zasubskrybuj kalendarz",
    pastTitle: "Poprzednie spotkania",
    pastDetails: "Szczegóły na Luma",
    showCalendar: "Pokaż kalendarz z Luma",
    embedNote:
      "Kalendarz ładuje się z luma.com dopiero po kliknięciu. Od tego momentu obowiązuje polityka prywatności Luma.",
    embedTitle: "Kalendarz wydarzeń zielonagora.IT na Luma",
    subscribe:
      "Chcesz wiedzieć o kolejnych spotkaniach? Zasubskrybuj nasz kalendarz na Luma, a powiadomienie przyjdzie samo.",
  },
  about: {
    title: "Jak powstała ta strona",
    description:
      "Strona zielonagora.it powstała z pomocą AI (Claude Code). Kod, instrukcje dla AI, testy i decyzje są publiczne.",
    lead: "Tę stronę zbudowaliśmy z pomocą AI (Claude Code). Mówimy o tym otwarcie, bo wiemy, że „kod pisany przez AI” budzi wątpliwości. Zamiast przekonywać, pokazujemy:",
    facts: [
      { title: "Cały kod jest publiczny", body: "na GitHubie, na licencji MIT." },
      { title: "Instrukcje, które dostaje AI,", body: "leżą w repozytorium w pliku CLAUDE.md." },
      {
        title: "Każda zmiana przechodzi automatyczne testy:",
        body: "działania strony, dostępności (WCAG 2.2 AA) i wydajności. Wyniki są widoczne przy każdym zgłoszeniu.",
      },
      {
        title: "Ważne decyzje są zapisane",
        body: "w katalogu docs/adr wraz z uzasadnieniem.",
      },
      {
        title: "Człowiek zatwierdza każdą zmianę.",
        body: "AI proponuje, odpowiedzialność jest nasza.",
      },
    ],
    reportTitle: "Zgłoś błąd albo pomysł",
    report:
      "Znalazłeś błąd albo masz pomysł? Zgłoś go na GitHubie. Jeśli coś jest niedostępne dla osób korzystających z czytnika ekranu lub klawiatury, traktujemy to jako błąd o najwyższym priorytecie.",
    linksTitle: "Zobacz sam",
    repoLink: "Repozytorium strony",
    claudeMdLink: "Instrukcje dla AI (CLAUDE.md)",
    adrLink: "Zapisane decyzje (docs/adr)",
    issuesLink: "Zgłoszenia na GitHubie",
    designSystemLink: "Design System",
  },
  designSystem: {
    title: "Design System",
    description:
      "Żywa dokumentacja wyglądu zielonagora.it: kolory z testem kontrastu, typografia, odstępy i komponenty.",
    lead: "Żywa dokumentacja: wszystko na tej stronie jest generowane z tych samych plików i komponentów, z których zbudowana jest reszta serwisu.",
    principlesTitle: "Zasady",
    principles: [
      "Strona jest ciemna. Zieleń #35FF65 tylko na ciemnym tle: na białym nie spełnia WCAG.",
      "Komponenty używają wyłącznie tokenów semantycznych (--tk-*), nigdy surowych wartości.",
      "Każda para kolorów tekst/tło ma test kontrastu. Zmiana koloru bez zielonego testu nie przejdzie.",
      "Widoczny fokus na wszystkim, co klikalne. Cele dotykowe min. 44 px. Animacje wyłączone przy ograniczonym ruchu.",
    ],
    colorsTitle: "Kolory i kontrast",
    scalesTitle: "Typografia, odstępy, promienie",
    componentsTitle: "Komponenty",
    contentComponentsTitle: "Komponenty treści",
    sourceLink: "Kod komponentów na GitHubie",
  },
  privacy: {
    title: "Polityka prywatności",
    description: "Strona zielonagora.it nie używa cookies i nie zbiera danych osobowych.",
    body: "Ta strona nie używa plików cookies i nie zbiera danych osobowych. Do liczenia odwiedzin używamy Vercel Web Analytics, które działa bez cookies i nie identyfikuje osób.",
    luma: "Kalendarz Luma ładuje się dopiero po kliknięciu, a od tego momentu obowiązuje",
    lumaPolicyLink: "polityka prywatności Luma",
    contact: "Kontakt w sprawach danych:",
  },
  hackathon: {
    title: "AI dla Zielonej Góry",
    lead: "Hackathon społeczności zielonagora.IT i Centrum Kompetencji AI.",
    soon: "Chcemy sprawdzić, co mieszkańcy Zielonej Góry potrafią zbudować z pomocą AI dla swojego miasta. Szczegóły (termin, format, zasady) dopracowujemy właśnie teraz, w otwartym repozytorium. Gdy będą gotowe, pojawią się tutaj.",
    notifyTitle: "Chcesz wiedzieć pierwszy?",
    notifyBody: "Zasubskrybuj kalendarz zielonagora.IT na Luma.",
    organizers: "Organizatorzy: zielonagora.IT, Centrum Kompetencji AI.",
  },
};

export type Dictionary = typeof pl;
