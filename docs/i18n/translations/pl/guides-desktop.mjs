export default {
  title: "Ikony pulpitu w Windows: ukrywanie i szybki dostęp bez minimalizacji | Studio Obara",
  desc: "IconBlind ukrywa ikony pulpitu Windows. DeskHarbor pozwala klikać prawdziwe ikony bez minimalizowania bieżącej aplikacji. LazySwitch wkłada akcję w róg ekranu.",
  h1: "Ikony pulpitu",
  body: [
    { h2: "Chcę ukryć ikony pulpitu", id: "hide" },
    `Czasem chcesz widzieć samą tapetę i przywoływać ikony tylko wtedy, gdy są potrzebne. Bywa też odwrotnie: ikony są na co dzień widoczne, ale na chwilę mają zniknąć. Wtedy przyda się <a href="@iconblind">IconBlind</a>. Przełączysz je lewym kliknięciem ikony w obszarze powiadomień, dwukliknięciem pustego miejsca na pulpicie albo skrótem. Program korzysta z funkcji Windows „Pokaż ikony pulpitu”, więc zostaje przy ustawieniu, które Windows już ma. Plik ma około 150 KB i prawie nie obciąża systemu.`,
    `Przydaje się też, gdy ikony trzeba schować w pośpiechu albo gdy podczas transmisji pulpit ma wyglądać schludnie. FocusAura i CursorBeacon użyte razem z nim robią ten pulpit jeszcze czytelniejszym. DeskHarbor zostawia ikony w zasięgu, więc ukrycie ich nie przeszkadza w pracy.`,
    { h2: "Chcę od razu kliknąć ikonę na pulpicie", id: "open" },
    `Czasem chcesz kliknąć ikonę pulpitu, nie przerywając tego, co robisz. Wygodniej, gdy da się to zrobić bez minimalizowania używanej aplikacji. Wtedy przyda się <a href="@deskharbor">DeskHarbor</a>. Nie potrzebujesz osobnego folderu ani rejestrowania ikon. Pliki i skróty, które są teraz na pulpicie, wychodzą na wierzch i obsługujesz je prawie tak samo jak na pulpicie. Działają też po przełączeniu pulpitów wirtualnych. Położenie i rozmiar palety są pamiętane osobno dla każdego monitora. Dołączony DeskSnap zapisuje i przywraca obecny układ ikon. Dołączony PinnedApps otwiera aplikacje przypięte do paska zadań. Oba są w menu kontekstowym palety.`,
    `Po zainstalowaniu <a href="@lazyswitch">LazySwitch</a> przesunięcie myszy w róg monitora może wywołać Pokaż pulpit w Windows, paletę DeskHarbor lub pokazywanie i ukrywanie ikon pulpitu. <a href="@guides/hot-corner">Każdemu rogowi przypisujesz inną akcję</a>. Pokaż pulpit chwilowo odsuwa otwarte okna, by widać było pulpit; DeskHarbor to paleta do klikania ikon bez minimalizowania okien. Przypisz potrzebną akcję do rogu. Tylko widoczność ikon? Do tego służy <a href="@iconblind">IconBlind</a>.`,
  ],
  faq: [
    {
      q: "Czy po ukryciu ikon pliki znikają?",
      a: "Nie. IconBlind zmienia tylko to, czy Windows je pokazuje, i korzysta ze standardowej funkcji Windows.",
    },
    {
      q: "Czy po zamknięciu aplikacji ikony wracają?",
      a: "Nie. Zostają w stanie, w jakim je zostawiłeś. To samo ustawienie jest też w menu Widok po kliknięciu pulpitu prawym przyciskiem.",
    },
    {
      q: "Czy DeskHarbor to launcher, do którego trzeba coś wpisać?",
      a: "Nie. Pokazuje prawdziwy pulpit, więc możesz z niego korzystać od razu.",
    },
    {
      q: "Czy muszę zainstalować IconBlind, DeskHarbor i LazySwitch razem?",
      a: "Do samego ukrywania ikon wystarczy IconBlind. Żeby klikać ikony pulpitu bez minimalizowania bieżącej aplikacji, potrzebny jest DeskHarbor. Wtedy warto dodać też LazySwitch.",
    },
  ],
  end: {
    p: "Do ukrywania ikon jest IconBlind, do korzystania z nich bez minimalizowania bieżącej aplikacji DeskHarbor, a do rogów ekranu LazySwitch.",
    to: "#apps",
  },
};
