// fr: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Modifiez facilement les réglages Windows | Studio Obara",
  desc: "Setora réunit les réglages intégrés de Windows (tactile, Snap, invites clavier, barre des tâches, menu Démarrer, extensions de fichiers, etc.) dans une liste de 24 lignes. Windows 10/11, Microsoft Store.",
  category: "Paramètres Windows",
  tagline: "Modifiez facilement les réglages Windows.",
  lead: "Quand une fonction Windows est utile mais gênante, basculez-la facilement depuis une liste.",
  note: "L’application ne surveille ni n’intercepte le clavier ou la souris. Activer un interrupteur ne garantit pas que le symptôme disparaîtra.",
  heroAlt: "Setora main window with the “Screen changes or opens by itself” category and touchpad rows",
  heroCap: "Exemple de réglage",
  featuresIntro: "Sans parcourir les menus profonds des Paramètres, changez les réglages Windows facilement.",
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
      q: "Si j’active un interrupteur, le problème sera-t-il toujours corrigé ?",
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
  rowsCatalog: rowsFor.fr,
};
