// zh-Hans: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Windows 设置，简单更改 | Studio Obara",
  desc: "Setora 以日常用语列出 Windows 内置设置——意外触控与贴靠、按键提示、任务栏与“开始”杂乱、隐藏扩展名等，无需在“设置”里层层查找。24 项，Windows 10/11，Microsoft Store。不用在「设置」里层层翻找。24 项用日常说法列出，适合 Windows 10/11。",
  category: "Windows 设置",
  tagline: "Windows 设置，简单更改。",
  lead: "把“有用但有点碍事”的 Windows 行为，从一份清单里轻松切换。",
  note: "本应用不会自行监视或拦截键盘、鼠标输入。打开开关也不能保证症状一定会消失。",
  heroAlt: "Setora 主窗口，「屏幕自己变化或打开」分类及触控板、小组件等行",
  heroCap: "设置项示例",
  featuresIntro: "不必在“设置”里层层查找，轻松切换 Windows 设置。",
  features: [
    {
      h: "24 个问题，一份清单",
      p: "触控板三指、四指手势，小组件，任务栏搜索，“开始”对齐，贴靠布局与贴靠助手，粘滞键/筛选键/切换键提示，Print Screen、Xbox Game Bar、扩展名显示、登录时自动重启应用、开机启动应用整理等。",
      hl: true
    },
    {
      h: "需重启或注销的行有标记",
      p: "需要重启电脑或注销才能生效的行会显示标记，退出时也可能出现提示。"
    },
    {
      h: "不劫持输入",
      p: "本应用不会安装自己的键盘或鼠标钩子，只更改 Windows 设置。"
    }
  ],
  shots: [
    {
      alt: "触控板手势、小组件等行，带开关和下拉菜单",
      cap: "部分行可在右侧选择与 Windows“设置”相同的选项。"
    },
    {
      alt: "列表下方：扩展名、“开始”推荐、登录时打开的应用",
      cap: "需要重启后生效的行会显示标记。"
    }
  ],
  faq: [
    {
      q: "打开开关后，现象一定会改善吗？",
      a: "不一定。因电脑或 Windows 版本不同，有些行可能无效；同一现象也可能由鼠标、键盘等其他原因引起。"
    },
    {
      q: "会监视键盘或鼠标吗？",
      a: "不会。只更改 Windows 内置设置（包括 Windows 已在使用的注册表项）。"
    },
    {
      q: "会关闭粘滞键或筛选键吗？",
      a: "不会。相关行只是阻止弹出确认提示的快捷键。若您已在用粘滞键，仍可继续使用。"
    }
  ],
  related: [
    "若想快速显示或隐藏桌面图标，可看看 <a href=\"@iconblind\">IconBlind</a>。",
    "若要通过屏幕角落呼出 Windows 操作及其他 Studio Obara 应用，可看看 <a href=\"@lazyswitch\">LazySwitch</a>。",
    "<a href=\"@guides/active-window\">分不清哪个窗口处于活动状态</a>"
  ],
  rowsCatalog: rowsFor["zh-Hans"],
};
