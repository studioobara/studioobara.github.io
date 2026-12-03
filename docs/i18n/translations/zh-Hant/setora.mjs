// zh-Hant: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Windows 設定，簡單變更 | Studio Obara",
  desc: "Setora 以日常用語列出 Windows 內建設定——意外觸控與貼靠、按鍵提示、工作列與開始建議、隱藏副檔名等，無需在「設定」裡層層尋找。24 項，Windows 10/11，Microsoft Store。",
  category: "Windows 設定",
  tagline: "Windows 設定，簡單變更。",
  lead: "把「有用但有點礙事」的 Windows 行為，從一份清單輕鬆切換。",
  note: "本應用不會自行監視或攔截鍵盤、滑鼠輸入。開啟開關也不能保證症狀一定會消失。",
  heroAlt: "Setora main window with the “Screen changes or opens by itself” category and touchpad rows",
  heroCap: "設定項目範例",
  featuresIntro: "不必在「設定」裡層層查找，輕鬆切換 Windows 設定。",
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
      q: "開啟開關後，現象一定會改善嗎？",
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
  rowsCatalog: rowsFor["zh-Hant"],
};
