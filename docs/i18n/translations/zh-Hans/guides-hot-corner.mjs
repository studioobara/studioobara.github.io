export default {
  "title": "Windows 触发角：鼠标移到屏幕四角就打开应用 | Studio Obara",
  "desc": "想把鼠标移到屏幕四角就执行任务视图、显示桌面、切换桌面图标显示或启动应用时，LazySwitch 可为 Windows 10/11 添加热角功能。每角可设范围与延迟，未使用的角落可关闭以免误触，需要联动的 Studio Obara 应用请另外安装。详情请参阅 Studio Obara 官网说明。",
  "h1": "想把鼠标移到屏幕四角就打开应用",
  "body": [
    "想把鼠标移到屏幕四角就执行特定操作，推荐使用 <a href=\"@lazyswitch\">LazySwitch</a>。四个角落可以分别设置不同的操作，不用的角落可以关闭。",
    "可以设置的有：任务视图、显示桌面、显示和隐藏桌面图标，以及 <a href=\"@deskharbor\">DeskHarbor</a> 的面板、<a href=\"@memopalette\">MemoPalette</a> 的便笺窗口、<a href=\"@vireluno\">Vireluno Capture</a>。DeskHarbor、MemoPalette 和 Vireluno 并不包含在 LazySwitch 中，需要另外安装。",
    "触发范围和等待时间，可以按角落分别调整。也可以设置为仅在按住 Ctrl 键时才响应。",
    "例如：左上角打开任务视图，右上角打开 DeskHarbor，左下角打开 MemoPalette，右下角打开 Vireluno Capture。这只是一个例子，并不需要把四个角都用上。",
    "想<a href=\"@guides/desktop#hide\">隐藏桌面图标</a>时，推荐使用 <a href=\"@iconblind\">IconBlind</a>。想<a href=\"@guides/desktop#open\">马上点一下桌面上的图标</a>时，推荐使用 DeskHarbor。打开之后，操作文件用 DeskHarbor，给截图加标注用 Vireluno，编辑便笺用 MemoPalette 都很方便。而 LazySwitch，则是在你把鼠标移到屏幕角落时，打开对应的应用。"
  ],
  "faq": [
    {
      "q": "只安装 LazySwitch 就够了吗？",
      "a": "如果只需要任务视图、显示桌面、显示和隐藏桌面图标，只装 LazySwitch 就够了。如果还想呼出联动的应用，则需要另外安装 DeskHarbor、MemoPalette、Vireluno。"
    },
    {
      "q": "总是不小心触发，很困扰。",
      "a": "请尝试关闭那个角落，或者修改触发范围和触发前的等待时间。另外，设置为仅在按住 Ctrl 键时才响应，也能减少误触。"
    },
    {
      "q": "“显示桌面”和 DeskHarbor 是一回事吗？",
      "a": "不是。Windows 的显示桌面，与 DeskHarbor 的面板是不同的操作。面板可以在不最小化窗口的情况下操作图标。"
    },
    {
      "q": "LazySwitch 里也包含便笺和截图功能吗？",
      "a": "不包含。便笺请安装 MemoPalette，截图请安装 Vireluno。"
    }
  ],
  "end": {
    "h2": "了解 LazySwitch 的功能",
    "p": "每个角落除了可以设置操作，还可以设置触发范围和触发前的等待时间。",
    "btn": "查看 LazySwitch",
    "to": "lazyswitch"
  }
};
