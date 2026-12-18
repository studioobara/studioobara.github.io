// zh-Hant: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Windows 設定，簡單變更 | Studio Obara",
  desc: "Setora 以日常用語列出 Windows 內建設定——意外觸控與貼靠、按鍵提示、工作列與開始建議、隱藏副檔名等，無需在「設定」裡層層尋找。24 項，Windows 10/11，Microsoft Store。不用在「設定」裡層層翻找。24 項用日常說法列出，適合 Windows 10/11。可在商店取得。",
  category: "Windows 設定",
  tagline: "Windows 設定，簡單變更。",
  lead: "把「有用但有點礙事」的 Windows 行為，從一份清單輕鬆切換。",
  note: "本應用不會自行監視或攔截鍵盤、滑鼠輸入。開啟開關也不能保證症狀一定會消失。",
  heroAlt: "Setora 主視窗，「螢幕自己變化或開啟」分類及觸控板、小工具等列",
  heroCap: "設定項目範例",
  featuresIntro: "不必在「設定」裡層層查找，輕鬆切換 Windows 設定。",
  features: [
    {
      h: "24 個困擾，一份清單",
      p: "觸控板三指、四指手勢，小工具，工作列搜尋，[開始] 對齊，貼齊配置與貼齊助手，黏滯鍵/篩選鍵/切換鍵提示，Print Screen、Xbox Game Bar、副檔名顯示、登入時自動重新啟動應用程式、開機啟動應用程式整理等。",
      hl: true
    },
    {
      h: "需重新啟動或登出的列有標記",
      p: "需要重新啟動電腦或登出才會生效的列會顯示標記，結束時也可能出現提示。"
    },
    {
      h: "不攔截輸入",
      p: "本應用不會安裝自己的鍵盤或滑鼠 hook，只變更 Windows 設定。"
    }
  ],
  shots: [
    {
      alt: "觸控板手勢、小工具等列，附開關與下拉式選單",
      cap: "部分列可在右側選擇與 Windows「設定」相同的選項。"
    },
    {
      alt: "清單下方：副檔名、[開始] 建議、登入時開啟的應用程式",
      cap: "需要重新啟動後才生效的列會顯示標記。"
    }
  ],
  faq: [
    {
      q: "開啟開關後，現象一定會改善嗎？",
      a: "不一定。因電腦或 Windows 版本不同，有些列可能無效；同一現象也可能由滑鼠、鍵盤等其他原因引起。"
    },
    {
      q: "會監視鍵盤或滑鼠嗎？",
      a: "不會。只變更 Windows 內建設定（包括 Windows 已在使用的登錄值）。"
    },
    {
      q: "會關閉黏滯鍵或篩選鍵嗎？",
      a: "不會。相關列只是阻止顯示確認提示的快速鍵。若您已在用黏滯鍵，仍可繼續使用。"
    }
  ],
  related: [
    "若想快速顯示或隱藏桌面圖示，可看看 <a href=\"@iconblind\">IconBlind</a>。",
    "若要透過螢幕角落呼叫 Windows 操作及其他 Studio Obara 應用程式，可看看 <a href=\"@lazyswitch\">LazySwitch</a>。",
    "<a href=\"@guides/active-window\">分不清哪個視窗處於作用中</a>"
  ],
  rowsCatalog: rowsFor["zh-Hant"],
};
