// de: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Windows-Einstellungen einfach ändern | Studio Obara",
  desc: "Setora listet integrierte Windows-Einstellungen—Touchpad, Snap, Tastenhinweise, Taskleiste, Start, Dateiendungen und mehr—in 24 Zeilen. Windows 10/11, Microsoft Store.",
  category: "Windows-Einstellungen",
  tagline: "Windows-Einstellungen einfach ändern.",
  lead: "Wenn eine Windows-Funktion nützlich, aber störend ist, schalten Sie sie einfach in einer Liste um.",
  note: "Die App überwacht oder fängt Tastatur- und Mauseingaben nicht selbst ab. Ein eingeschalteter Schalter garantiert nicht, dass das Symptom verschwindet.",
  heroAlt: "Setora-Hauptfenster mit der Kategorie „Bildschirm wechselt oder öffnet sich von selbst“ und Zeilen für Touchpad, Widgets usw.",
  heroCap: "Ein Beispiel für einen Einstellungseintrag",
  featuresIntro: "Ohne tiefe Menüs in den Einstellungen wechseln Sie Windows-Einstellungen einfach.",
  features: [
    {
      h: "24 Einträge in einer Liste",
      p: "Touchpad-Gesten mit drei und vier Fingern, Widgets, Taskleistersuche, Start-Ausrichtung, Snap-Layouts und -Hilfe, Hinweise zu Einrast-, Filter- und Umschalttaste, Print Screen, Xbox Game Bar, Dateiendungen, App-Neustart bei der Anmeldung, Apps beim Start und mehr.",
      hl: true
    },
    {
      h: "Hinweise auf Neustart und Abmeldung",
      p: "Einträge, die einen PC-Neustart oder eine Abmeldung erfordern, erhalten ein Badge. Beim Beenden kann ein Hinweis erscheinen."
    },
    {
      h: "Kein Abfangen von Eingaben",
      p: "Setora installiert keine eigenen Tastatur- oder Maus-Hooks. Es ändert Windows-Einstellungen."
    }
  ],
  shots: [
    {
      alt: "Zeilen für Touchpad-Gesten, Widgets und Ähnliches – mit Schaltern und Dropdowns",
      cap: "Bei manchen Zeilen wählen Sie rechts dieselben Optionen wie in den Windows-Einstellungen."
    },
    {
      alt: "Untere Zeilen: Dateiendungen, Start-Empfehlungen, Apps beim Anmelden",
      cap: "Einträge, die einen Neustart erfordern, sind mit einem Badge gekennzeichnet."
    }
  ],
  faq: [
    {
      q: "Wenn ich einen Schalter einschalte, wird das Problem immer behoben?",
      a: "Nicht immer. Manche Zeilen gelten auf Ihrem PC oder Ihrer Windows-Version nicht, oder dieselbe Störung hat eine andere Ursache – auch Maus oder Tastatur."
    },
    {
      q: "Überwacht die App Tastatur oder Maus?",
      a: "Nein. Es werden nur integrierte Windows-Einstellungen geändert (einschließlich Registry-Werte, die Windows bereits nutzt)."
    },
    {
      q: "Schaltet sie Einrast- oder Filtertasten aus?",
      a: "Nein. Diese Zeilen stoppen nur die Tastenkombination, die den Bestätigungshinweis anzeigt. Wenn Sie Einrasttasten bereits nutzen, funktioniert das weiter."
    }
  ],
  related: [
    "Desktop-Symbole schnell ein- oder ausblenden: <a href=\"@iconblind\">IconBlind</a>.",
    "Hot Corners für Windows-Aktionen und andere Studio-Obara-Apps: <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">Man erkennt nicht, welches Fenster aktiv ist</a>"
  ],
  rowsCatalog: rowsFor.de,
};
