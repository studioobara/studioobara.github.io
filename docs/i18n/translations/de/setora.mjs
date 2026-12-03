// de: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Windows-Einstellungen einfach ändern | Studio Obara",
  desc: "Setora listet integrierte Windows-Einstellungen—Touchpad, Snap, Tastenhinweise, Taskleiste, Start, Dateiendungen und mehr—in 24 Zeilen. Windows 10/11, Microsoft Store.",
  category: "Windows-Einstellungen",
  tagline: "Windows-Einstellungen einfach ändern.",
  lead: "Wenn eine Windows-Funktion nützlich, aber störend ist, schalten Sie sie einfach in einer Liste um.",
  note: "Die App überwacht oder fängt Tastatur- und Mauseingaben nicht selbst ab. Ein eingeschalteter Schalter garantiert nicht, dass das Symptom verschwindet.",
  heroAlt: "Setora main window with the “Screen changes or opens by itself” category and touchpad rows",
  heroCap: "Ein Beispiel für einen Einstellungseintrag",
  featuresIntro: "Ohne tiefe Menüs in den Einstellungen wechseln Sie Windows-Einstellungen einfach.",
  features: [
    {
      h: "24 rows in one list",
      p: "Touchpad three- and four-finger gestures, Widgets, taskbar Search, Start alignment, Snap layouts and Assist, Sticky/Filter/Toggle Key prompts, Print Screen, Xbox Game Bar, file extensions, sign-in app restart, and more.",
      hl: true
    },
    {
      h: "Restart and sign-out badges",
      p: "Rows that need a PC restart or sign-out show a badge. You may see a prompt when you exit."
    },
    {
      h: "No input hooking",
      p: "Setora does not install its own keyboard or mouse hooks. It changes Windows settings."
    }
  ],
  shots: [
    {
      alt: "Rows for touchpad gestures, Widgets, and similar—with switches and dropdowns",
      cap: "Some rows use the same choices as Windows Settings on the button to the right."
    },
    {
      alt: "Lower rows: file extensions, Start recommendations, apps opening at sign-in",
      cap: "Rows that need a restart show a badge."
    }
  ],
  faq: [
    {
      q: "Wenn ich einen Schalter einschalte, wird das Problem immer behoben?",
      a: "Not always. Some rows may not apply on your PC or Windows version, or the same symptom may have another cause—including your mouse or keyboard."
    },
    {
      q: "Does it watch my keyboard or mouse?",
      a: "No. It only changes built-in Windows settings (including registry values Windows already uses)."
    },
    {
      q: "Does it turn Sticky Keys or Filter Keys off?",
      a: "No. Those rows only stop the shortcut that shows the confirmation prompt. If you already use Sticky Keys, it keeps working."
    }
  ],
  related: [
    "To show or hide desktop icons quickly, see <a href=\"@iconblind\">IconBlind</a>.",
    "For hot corners that open Windows actions and other Studio Obara apps, see <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">You cannot tell which window is active</a>"
  ],
  rowsCatalog: rowsFor.de,
};
