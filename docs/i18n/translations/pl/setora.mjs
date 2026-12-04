// pl: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Łatwa zmiana ustawień Windows | Studio Obara",
  desc: "Setora zbiera wbudowane ustawienia Windows—dotyk, Snap, monity klawiszy, pasek zadań, Menu Start, rozszerzenia—w 24 pozycje. Windows 10/11, Microsoft Store.",
  category: "Ustawienia Windows",
  tagline: "Łatwa zmiana ustawień Windows.",
  lead: "Gdy funkcja Windows jest przydatna, ale przeszkadza, przełącz ją łatwo z jednej listy.",
  note: "Aplikacja nie monitoruje ani nie przechwytuje klawiatury ani myszy. Włączenie przełącznika nie gwarantuje, że objaw ustąpi.",
  heroAlt: "Główne okno Setora z kategorią „Ekran sam się zmienia lub otwiera” oraz wierszami touchpada, widżetów itd.",
  heroCap: "Przykładowy wpis ustawienia",
  featuresIntro: "Bez głębokich ścieżek w Ustawieniach łatwo przełączasz ustawienia Windows.",
  features: [
    {
      h: "24 pozycje na jednej liście",
      p: "Gesty touchpada trzema i czterema palcami, Widżety, wyszukiwanie na pasku zadań, wyrównanie Menu Start, układy Snap i pomoc Snap, monity Klawiszy trwałych/Filtrujących/Przełączania, Print Screen, Xbox Game Bar, rozszerzenia plików, restart aplikacji przy logowaniu, aplikacje przy starcie i więcej.",
      hl: true
    },
    {
      h: "Odznaki restartu i wylogowania",
      p: "Wiersze wymagające restartu PC lub wylogowania mają odznakę. Przy zamykaniu może pojawić się komunikat."
    },
    {
      h: "Bez przechwytywania wejścia",
      p: "Setora nie instaluje własnych hooków klawiatury ani myszy. Zmienia ustawienia Windows."
    }
  ],
  shots: [
    {
      alt: "Wiersze gestów touchpada, Widżetów itp. — przełączniki i listy rozwijane",
      cap: "Niektóre wiersze mają te same opcje co Ustawienia Windows po prawej."
    },
    {
      alt: "Dolne wiersze: rozszerzenia, polecenia Start, aplikacje przy logowaniu",
      cap: "Wiersze wymagające restartu mają odznakę."
    }
  ],
  faq: [
    {
      q: "Czy po włączeniu przełącznika problem zawsze ustąpi?",
      a: "Nie zawsze. Niektóre wiersze nie działają na Twoim PC lub wersji Windows, albo ten sam objaw ma inną przyczynę — także mysz lub klawiaturę."
    },
    {
      q: "Czy monitoruje klawiaturę lub mysz?",
      a: "Nie. Zmienia tylko wbudowane ustawienia Windows (w tym wartości rejestru, których Windows już używa)."
    },
    {
      q: "Czy wyłącza Klawisze trwałe lub Filtrujące?",
      a: "Nie. Te wiersze zatrzymują tylko skrót pokazujący monit potwierdzenia. Jeśli już używasz Klawiszy trwałych, nadal działają."
    }
  ],
  related: [
    "Aby szybko pokazać lub ukryć ikony pulpitu, zobacz <a href=\"@iconblind\">IconBlind</a>.",
    "Dla aktywnych narożników uruchamiających akcje Windows i inne aplikacje Studio Obara, zobacz <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">Nie widać, które okno jest aktywne</a>"
  ],
  rowsCatalog: rowsFor.pl,
};
