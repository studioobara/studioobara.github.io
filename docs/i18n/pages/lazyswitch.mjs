// LazySwitch product page — copy for all 11 languages.
// Search wording follows each locale's official Windows terms (Task View, Show desktop, notification area)
// and the macOS name people there actually search for ("hot corners").

export default {
  key: "lazyswitch",
  name: "LazySwitch",
  storeId: "9NRPVTK2PM9T",
  icon: "lazyswitch.png",
  hero: { src: "lazyswitch-settings.webp" },
  shots: [
    { src: "lazyswitch-settings-d.webp", w: 1280, h: 1040 },
    { src: "lazyswitch-tray.webp", w: 955, h: 556 },
  ],
  guide: "guides/hot-corner",
  langs: {
    ja: {
      title: `LazySwitch | 画面の隅が、ショートカットになる。 | Studio Obara`,
      desc: `マウスを画面の四隅へ移動するだけで、タスクビュー、デスクトップ表示、デスクトップアイコンの表示/非表示、Studio Obara アプリの起動などを呼び出せる Windows 向けホットコーナーツール LazySwitch。各コーナーの反応範囲・遅延・Ctrl 条件も設定でき、Windows 10/11 に対応します。`,
      category: `ホットコーナー`,
      tagline: `画面の隅が、ショートカットになる。`,
      lead: `マウスを画面の四隅へ移動するだけで、タスクビューの表示やデスクトップの表示、デスクトップアイコンの表示/非表示、Studio Obaraの対応アプリを呼び出せるホットコーナーツールです。`,
      note: `連携するアプリは別途インストールが必要です。`,
      heroAlt: `四隅ごとの動作を設定`,
      heroCap: `四隅ごとの動作を設定`,
      featuresIntro: `マウスを画面の隅へ移動する操作を、タスクの切り替えやデスクトップまわりの操作、日常使いのアプリの呼び出しに活用できます。`,
      features: [
        { h: `四隅ごとに好きな動作を設定`, p: `画面の四隅それぞれに動作を割り当てられます。使わない角は無効にできるため、普段のマウス操作を邪魔しません。` },
        { h: `Windowsの操作をマウスだけで呼び出し`, p: `画面の隅へマウスを動かすだけで、タスクビューの表示・デスクトップの表示・デスクトップアイコンの表示/非表示を切り替えられます。キーボードへ手を移さずに操作できます。` },
        { h: `Studio Obaraの3製品と連携`, p: `<a href="@deskharbor">DeskHarbor</a>のパレット、<a href="@memopalette">MemoPalette</a>のメモ画面、<a href="@vireluno">Vireluno Capture</a>をホットコーナーから呼び出せます。各製品は別途インストールが必要です。`, hl: true },
        { h: `誤動作しにくい感度設定`, p: `反応する範囲と、反応するまでの待ち時間を調整できます。意図せず反応しやすい角だけ、検出条件を変えることも可能です。また、Ctrl キーを押しているときだけ反応する設定もできます。` },
      ],
      shots: [
        { alt: `LazySwitch の設定画面`, cap: `四隅ごとに動作・検出範囲・検出時間を設定できます。` },
        { alt: `LazySwitch のタスクトレイメニュー`, cap: `タスクトレイから各ホットコーナーの割り当てを素早く切り替えられます。` },
      ],
      faq: [
        { q: `四隅には、それぞれどのような機能を割り当てられますか？`, a: `タスクビュー、デスクトップの表示、デスクトップアイコンの表示/非表示のほか、DeskHarbor・MemoPalette・Vireluno Capture の呼び出しを割り当てられます。` },
        { q: `連携するアプリも一緒に入っていますか？`, a: `含まれていません。使うアプリは、別途インストールしてください。` },
        { q: `マウスを隅に移動すると、すぐ反応してしまいます。`, a: `使わない角はオフにできます。範囲と待ち時間は角ごとに変えられて、Ctrl キーを押しているときだけ反応させることもできます。` },
        { q: `アイコンを隠す IconBlind とは、何が違いますか？`, a: `アイコンの表示の切り替えのみを便利に行う場合は、<a href="@iconblind">IconBlind</a> をご利用ください。LazySwitch でもアイコンの表示/非表示を行えますが、操作はマウスをモニターの隅に移動することにより行います。` },
      ],
      related: [
        `ホットコーナーから開けるのは、<a href="@deskharbor">DeskHarbor</a>のパレット、<a href="@memopalette">MemoPalette</a>のメモ、<a href="@vireluno">Vireluno Capture</a>です。それぞれ別途インストールが必要です。`,
        `<a href="@guides/hot-corner">画面の四隅にマウスを移動するだけでアプリを開きたい</a>`,
      ],
    },

    en: {
      title: `LazySwitch | A screen corner becomes a shortcut. | Studio Obara`,
      desc: `Add hot corners to Windows: move the mouse into a screen corner to open Task View, show the desktop, show or hide desktop icons, or launch a Studio Obara app. Set the hit area, delay, and optional Ctrl key for each corner.`,
      category: `Hot corners`,
      tagline: `A screen corner becomes a shortcut.`,
      lead: `Move the pointer into a corner to open Task View, show the desktop, show or hide desktop icons, or open a Studio Obara app.`,
      note: `The linked apps are separate installs.`,
      heroAlt: `LazySwitch settings with a different action for each corner`,
      heroCap: `A different action for each corner`,
      featuresIntro: `Use the move into a screen corner for Task View, desktop actions, or opening the apps you use every day.`,
      features: [
        { h: `A different action for each corner`, p: `Assign an action to each of the four corners. Turn off the corners you do not use, so normal mouse movement is left alone.` },
        { h: `Windows actions with the mouse alone`, p: `Move the pointer into a corner to open Task View, show the desktop, or show or hide desktop icons, without reaching for the keyboard.` },
        { h: `Works with three Studio Obara apps`, p: `Open the <a href="@deskharbor">DeskHarbor</a> palette, the <a href="@memopalette">MemoPalette</a> notes window, or <a href="@vireluno">Vireluno Capture</a> from a hot corner. Each app is a separate install.`, hl: true },
        { h: `Fewer accidental triggers`, p: `Set how far into the corner the pointer must go, and how long it must stay there. A corner that triggers too easily can have its own settings. You can also make a corner react only while Ctrl is held down.` },
      ],
      shots: [
        { alt: `LazySwitch settings window`, cap: `Action, detection area, and delay for each corner.` },
        { alt: `LazySwitch system tray menu`, cap: `Switch each corner’s assignment quickly from the tray.` },
      ],
      faq: [
        { q: `What can I assign to each corner?`, a: `Task View, show desktop, show or hide desktop icons, plus launching DeskHarbor, MemoPalette, and Vireluno Capture.` },
        { q: `Are the linked apps included?`, a: `No. Install the ones you want to open separately.` },
        { q: `A corner triggers as soon as I move the mouse there.`, a: `Turn that corner off, change how far in the pointer must go or how long it must stay for each corner, or require the Ctrl key to be held.` },
        { q: `How is this different from IconBlind?`, a: `If you only want an easy way to show or hide desktop icons, use <a href="@iconblind">IconBlind</a>. LazySwitch can show or hide icons too, but you do it by moving the mouse to a corner of the monitor.` },
      ],
      related: [
        `From a hot corner you can open the <a href="@deskharbor">DeskHarbor</a> palette, the <a href="@memopalette">MemoPalette</a> notes, and <a href="@vireluno">Vireluno Capture</a>. Each requires a separate install.`,
        `<a href="@guides/hot-corner">Open an app by moving the mouse to a screen corner</a>`,
      ],
    },

    ko: {
      title: `LazySwitch | 화면 모서리, 바로 실행. | Studio Obara`,
      desc: `마우스를 화면 모서리로 옮기기만 하면 작업 보기, 바탕 화면 보기, 바탕 화면 아이콘 표시/숨기기, Studio Obara 앱 실행이 가능합니다. Windows 10/11용 핫 코너 LazySwitch로 모서리마다 감지 범위·대기 시간·Ctrl 조건을 설정할 수 있습니다.`,
      category: `핫 코너`,
      tagline: `화면 모서리, 바로 실행.`,
      lead: `마우스를 화면 모서리로 옮기면 작업 보기, 바탕 화면 보기, 바탕 화면 아이콘 표시/숨기기를 실행하거나 Studio Obara 앱을 열 수 있습니다.`,
      note: `연동되는 앱은 별도로 설치해야 합니다.`,
      heroAlt: `네 모서리별 동작을 설정하는 LazySwitch 설정 화면`,
      heroCap: `모서리마다 다른 동작 설정`,
      featuresIntro: `마우스를 화면 모서리로 옮기는 동작으로 작업 전환, 바탕 화면 조작, 자주 쓰는 앱 실행까지 할 수 있습니다.`,
      features: [
        { h: `네 모서리마다 원하는 동작 설정`, p: `화면 네 모서리에 각각 동작을 지정할 수 있습니다. 쓰지 않는 모서리는 끌 수 있어 평소 마우스 조작에 방해가 되지 않습니다.` },
        { h: `Windows 기능을 마우스만으로 실행`, p: `마우스를 화면 모서리로 옮기기만 하면 작업 보기, 바탕 화면 보기, 바탕 화면 아이콘 표시/숨기기를 실행할 수 있습니다. 키보드로 손을 옮길 필요가 없습니다.` },
        { h: `Studio Obara 앱 3종과 연동`, p: `<a href="@deskharbor">DeskHarbor</a>의 팔레트, <a href="@memopalette">MemoPalette</a>의 메모 창, <a href="@vireluno">Vireluno Capture</a>를 핫 코너에서 실행할 수 있습니다. 각 앱은 별도로 설치해야 합니다.`, hl: true },
        { h: `오작동을 줄이는 감도 설정`, p: `반응하는 범위와 반응하기까지의 대기 시간을 조절할 수 있습니다. 쉽게 오작동하는 모서리만 감지 조건을 따로 바꿀 수도 있으며, Ctrl 키를 누르고 있을 때만 반응하도록 설정할 수도 있습니다.` },
      ],
      shots: [
        { alt: `LazySwitch 설정 화면`, cap: `모서리마다 동작, 감지 범위, 감지 시간을 설정할 수 있습니다.` },
        { alt: `LazySwitch 알림 영역 메뉴`, cap: `알림 영역(시스템 트레이)에서 각 핫 코너의 할당을 빠르게 바꿀 수 있습니다.` },
      ],
      faq: [
        { q: `각 모서리에 어떤 기능을 지정할 수 있나요?`, a: `작업 보기, 바탕 화면 보기, 바탕 화면 아이콘 표시/숨기기, 그리고 DeskHarbor, MemoPalette, Vireluno Capture 실행을 지정할 수 있습니다.` },
        { q: `연동되는 앱도 함께 설치되나요?`, a: `아니요. 함께 설치되지 않으므로 사용할 앱을 따로 설치해 주세요.` },
        { q: `마우스를 모서리로 옮기면 바로 반응해서 불편합니다.`, a: `쓰지 않는 모서리는 끌 수 있습니다. 감지 범위와 대기 시간은 모서리마다 바꿀 수 있고, Ctrl 키를 누르고 있을 때만 반응하도록 설정할 수도 있습니다.` },
        { q: `바탕 화면 아이콘을 숨기는 IconBlind와는 무엇이 다른가요?`, a: `아이콘 표시 전환만 편하게 하고 싶다면 <a href="@iconblind">IconBlind</a>를 사용하세요. LazySwitch에서도 아이콘을 표시하거나 숨길 수 있지만, 마우스를 모니터 모서리로 옮기는 방식으로 조작합니다.` },
      ],
      related: [
        `핫 코너에서 열 수 있는 앱은 <a href="@deskharbor">DeskHarbor</a>의 팔레트, <a href="@memopalette">MemoPalette</a>의 메모, <a href="@vireluno">Vireluno Capture</a>입니다. 각각 별도 설치가 필요합니다.`,
        `<a href="@guides/hot-corner">마우스를 화면 모서리로 옮기기만 해서 앱을 열고 싶어요</a>`,
      ],
    },

    "zh-Hans": {
      title: `LazySwitch | 屏幕角落，随手触发。 | Studio Obara`,
      desc: `只需把鼠标移到屏幕四隅，就能打开任务视图、显示桌面、显示或隐藏桌面图标，或启动 Studio Obara 应用。LazySwitch 是 Windows 10/11 的触发角工具，每个角落可单独设置触发范围、等待时间与 Ctrl 条件，未使用的角落也可关闭以免误触。详情请参阅 Studio Obara 官网说明。`,
      category: `触发角`,
      tagline: `屏幕角落，随手触发。`,
      lead: `把鼠标指针移到屏幕角落，即可打开任务视图、显示桌面、显示或隐藏桌面图标，或启动 Studio Obara 的应用。`,
      note: `联动的应用需要另外安装。`,
      heroAlt: `为四个角落分别设置操作的 LazySwitch 设置界面`,
      heroCap: `为每个角落设置不同的操作`,
      featuresIntro: `把鼠标移到屏幕角落这个动作，可用于切换任务、操作桌面，以及启动日常常用的应用。`,
      features: [
        { h: `每个角落都能设置想要的操作`, p: `屏幕四个角落都可以分别指定操作。不用的角落可以关闭，因此不会干扰平时的鼠标操作。` },
        { h: `只用鼠标就能调用 Windows 功能`, p: `只需把鼠标移到屏幕角落，即可打开任务视图、显示桌面、显示/隐藏桌面图标，无需把手移到键盘上。` },
        { h: `与 Studio Obara 的三款应用联动`, p: `可从热角启动 <a href="@deskharbor">DeskHarbor</a> 的面板、<a href="@memopalette">MemoPalette</a> 的便笺窗口和 <a href="@vireluno">Vireluno Capture</a>。各应用需要另外安装。`, hl: true },
        { h: `不易误触的灵敏度设置`, p: `可调整触发范围和触发前的等待时间。对容易误触的角落，还能单独修改检测条件。也可以设置为仅在按住 Ctrl 键时才响应。` },
      ],
      shots: [
        { alt: `LazySwitch 设置界面`, cap: `可为每个角落设置操作、触发范围和等待时间。` },
        { alt: `LazySwitch 通知区域菜单`, cap: `可在通知区域（系统托盘）中快速切换各个热角的操作设置。` },
      ],
      faq: [
        { q: `每个角落分别可以设置哪些功能？`, a: `任务视图、显示桌面、显示/隐藏桌面图标，以及启动 DeskHarbor、MemoPalette 和 Vireluno Capture。` },
        { q: `联动的应用会一起安装吗？`, a: `不会。需要使用哪个应用，请另行安装。` },
        { q: `鼠标一移到角落就立刻触发了。`, a: `不用的角落可以关闭。触发范围和等待时间可按角落分别调整，也可以设置为仅在按住 Ctrl 键时才响应。` },
        { q: `和用来隐藏桌面图标的 IconBlind 有什么不同？`, a: `如果只想方便地切换桌面图标的显示，请使用 <a href="@iconblind">IconBlind</a>。LazySwitch 同样可以显示/隐藏图标，但操作方式是把鼠标移到显示器的角落。` },
      ],
      related: [
        `可从热角打开的有 <a href="@deskharbor">DeskHarbor</a> 的面板、<a href="@memopalette">MemoPalette</a> 的便笺和 <a href="@vireluno">Vireluno Capture</a>，均需另外安装。`,
        `<a href="@guides/hot-corner">想把鼠标移到屏幕四角就打开应用</a>`,
      ],
    },

    "zh-Hant": {
      title: `LazySwitch | 螢幕角落，隨手觸發。 | Studio Obara`,
      desc: `只要把滑鼠移到螢幕四隅，就能開啟工作檢視、顯示桌面、顯示或隱藏桌面圖示，或啟動 Studio Obara 應用程式。LazySwitch 是 Windows 10/11 的熱角工具，每個角落可個別設定觸發範圍、延遲與 Ctrl 條件，未使用的角落也可關閉以免誤觸。詳情請參閱 Studio Obara 官網說明。`,
      category: `熱角`,
      tagline: `螢幕角落，隨手觸發。`,
      lead: `把滑鼠游標移到螢幕角落，就能開啟工作檢視、顯示桌面、顯示或隱藏桌面圖示，或啟動 Studio Obara 的應用程式。`,
      note: `連動的應用程式需另行安裝。`,
      heroAlt: `為四個角落分別設定動作的 LazySwitch 設定畫面`,
      heroCap: `為每個角落設定不同的動作`,
      featuresIntro: `把滑鼠移到螢幕角落這個動作，可用來切換工作、操作桌面，以及啟動日常常用的應用程式。`,
      features: [
        { h: `每個角落都能設定想要的動作`, p: `螢幕四個角落都能分別指定動作。不使用的角落可以關閉，因此不會干擾平常的滑鼠操作。` },
        { h: `只用滑鼠就能呼叫 Windows 功能`, p: `只要把滑鼠移到螢幕角落，就能開啟工作檢視、顯示桌面、顯示／隱藏桌面圖示，不必把手移到鍵盤上。` },
        { h: `與 Studio Obara 的三款應用程式連動`, p: `可從熱角啟動 <a href="@deskharbor">DeskHarbor</a> 的面板、<a href="@memopalette">MemoPalette</a> 的便箋視窗與 <a href="@vireluno">Vireluno Capture</a>。各應用程式需另行安裝。`, hl: true },
        { h: `不易誤觸的靈敏度設定`, p: `可調整觸發範圍與觸發前的等待時間。對容易誤觸的角落，也能單獨變更偵測條件。亦可設定為僅在按住 Ctrl 鍵時才有反應。` },
      ],
      shots: [
        { alt: `LazySwitch 設定畫面`, cap: `可為每個角落設定動作、觸發範圍與等待時間。` },
        { alt: `LazySwitch 通知區域選單`, cap: `可從通知區域快速切換各熱角的動作設定。` },
      ],
      faq: [
        { q: `每個角落分別可以指派哪些功能？`, a: `工作檢視、顯示桌面、顯示／隱藏桌面圖示，以及啟動 DeskHarbor、MemoPalette 與 Vireluno Capture。` },
        { q: `連動的應用程式會一併安裝嗎？`, a: `不會。需要使用哪個應用程式，請另行安裝。` },
        { q: `滑鼠一移到角落就立刻觸發了。`, a: `不使用的角落可以關閉。觸發範圍與等待時間可依角落分別調整，也能設定為僅在按住 Ctrl 鍵時才有反應。` },
        { q: `與用來隱藏桌面圖示的 IconBlind 有什麼不同？`, a: `如果只想方便地切換桌面圖示的顯示，請使用 <a href="@iconblind">IconBlind</a>。LazySwitch 同樣能顯示／隱藏圖示，但操作方式是把滑鼠移到螢幕的角落。` },
      ],
      related: [
        `可從熱角開啟的有 <a href="@deskharbor">DeskHarbor</a> 的面板、<a href="@memopalette">MemoPalette</a> 的便箋與 <a href="@vireluno">Vireluno Capture</a>，皆需另行安裝。`,
        `<a href="@guides/hot-corner">想把滑鼠移到螢幕四角就開啟應用程式</a>`,
      ],
    },

    fr: {
      title: `LazySwitch | Un coin d’écran devient un raccourci. | Studio Obara`,
      desc: `Ajoutez des coins actifs à Windows : déplacez la souris dans un coin de l’écran pour ouvrir la Vue des tâches, afficher le Bureau, afficher ou masquer les icônes du Bureau, ou lancer une application Studio Obara. Zone, délai et touche Ctrl réglables pour chaque coin.`,
      category: `Coins actifs`,
      tagline: `Un coin d’écran devient un raccourci.`,
      lead: `Déplacez le pointeur dans un coin pour ouvrir la Vue des tâches, afficher le Bureau, afficher ou masquer les icônes du Bureau, ou lancer une application Studio Obara.`,
      note: `Les applications associées sont à installer séparément.`,
      heroAlt: `Paramètres de LazySwitch : une action différente pour chaque coin`,
      heroCap: `Une action différente pour chaque coin`,
      featuresIntro: `Le geste « souris dans un coin » permet d’ouvrir la Vue des tâches, d’agir sur le Bureau ou de lancer les applications que vous utilisez tous les jours.`,
      features: [
        { h: `Une action au choix pour chaque coin`, p: `Attribuez une action à chacun des quatre coins. Les coins inutilisés peuvent être désactivés, pour ne pas gêner vos déplacements habituels de souris.` },
        { h: `Des actions Windows à la souris seule`, p: `Il suffit de déplacer la souris dans un coin pour ouvrir la Vue des tâches, afficher le Bureau ou afficher/masquer les icônes du Bureau, sans toucher au clavier.` },
        { h: `Compatible avec trois applications Studio Obara`, p: `Ouvrez la palette de <a href="@deskharbor">DeskHarbor</a>, la fenêtre de notes de <a href="@memopalette">MemoPalette</a> ou <a href="@vireluno">Vireluno Capture</a> depuis un coin actif. Chaque application s’installe séparément.`, hl: true },
        { h: `Des réglages pour éviter les déclenchements involontaires`, p: `Réglez la zone de détection et le délai avant déclenchement. Un coin qui réagit trop facilement peut avoir ses propres réglages. Vous pouvez aussi n’autoriser le déclenchement que lorsque la touche Ctrl est enfoncée.` },
      ],
      shots: [
        { alt: `Paramètres de LazySwitch`, cap: `Action, zone de détection et délai pour chaque coin.` },
        { alt: `Menu de LazySwitch dans la zone de notification`, cap: `Modifiez rapidement l’action de chaque coin depuis la zone de notification.` },
      ],
      faq: [
        { q: `Que puis-je attribuer à chaque coin ?`, a: `La Vue des tâches, l’affichage du Bureau, l’affichage ou le masquage des icônes du Bureau, ainsi que le lancement de DeskHarbor, MemoPalette et Vireluno Capture.` },
        { q: `Les applications associées sont-elles incluses ?`, a: `Non. Installez séparément celles que vous souhaitez ouvrir.` },
        { q: `Le coin se déclenche dès que j’y déplace la souris.`, a: `Vous pouvez désactiver ce coin, modifier la zone de détection et le délai pour chaque coin, ou n’autoriser le déclenchement que lorsque la touche Ctrl est enfoncée.` },
        { q: `En quoi est-ce différent d’IconBlind ?`, a: `Si vous voulez seulement afficher ou masquer facilement les icônes du Bureau, utilisez <a href="@iconblind">IconBlind</a>. LazySwitch peut aussi le faire, mais en déplaçant la souris dans un coin de l’écran.` },
      ],
      related: [
        `Depuis un coin actif, vous pouvez ouvrir la palette de <a href="@deskharbor">DeskHarbor</a>, les notes de <a href="@memopalette">MemoPalette</a> et <a href="@vireluno">Vireluno Capture</a>. Chaque application s’installe séparément.`,
        `<a href="@guides/hot-corner">Ouvrir une application en déplaçant la souris dans un coin de l’écran</a>`,
      ],
    },

    de: {
      title: `LazySwitch | Aus einer Bildschirmecke wird ein Shortcut. | Studio Obara`,
      desc: `Hot Corners für Windows: Mauszeiger in eine Bildschirmecke bewegen und die Aufgabenansicht öffnen, den Desktop anzeigen, Desktopsymbole ein- oder ausblenden oder eine Studio-Obara-App starten. Bereich, Verzögerung und Strg-Taste lassen sich pro Ecke einstellen.`,
      category: `Aktive Ecken`,
      tagline: `Aus einer Bildschirmecke wird ein Shortcut.`,
      lead: `Bewegen Sie den Mauszeiger in eine Ecke, um die Aufgabenansicht zu öffnen, den Desktop anzuzeigen, Desktopsymbole ein- oder auszublenden oder eine Studio-Obara-App zu starten.`,
      note: `Die verknüpften Apps müssen separat installiert werden.`,
      heroAlt: `LazySwitch-Einstellungen: eine eigene Aktion für jede Ecke`,
      heroCap: `Für jede Ecke eine andere Aktion`,
      featuresIntro: `Die Mausbewegung in eine Bildschirmecke lässt sich für die Aufgabenansicht, Desktop-Aktionen oder den Start häufig genutzter Apps einsetzen.`,
      features: [
        { h: `Für jede Ecke eine eigene Aktion`, p: `Weisen Sie jeder der vier Ecken eine Aktion zu. Nicht benötigte Ecken lassen sich deaktivieren, sodass die normale Mausbedienung ungestört bleibt.` },
        { h: `Windows-Aktionen allein mit der Maus`, p: `Mauszeiger in eine Ecke bewegen – schon öffnen Sie die Aufgabenansicht, zeigen den Desktop an oder blenden Desktopsymbole ein oder aus. Ohne Griff zur Tastatur.` },
        { h: `Zusammenspiel mit drei Studio-Obara-Apps`, p: `Starten Sie die Palette von <a href="@deskharbor">DeskHarbor</a>, das Notizfenster von <a href="@memopalette">MemoPalette</a> oder <a href="@vireluno">Vireluno Capture</a> direkt aus einer Ecke. Jede App wird separat installiert.`, hl: true },
        { h: `Einstellungen gegen versehentliches Auslösen`, p: `Legen Sie fest, wie weit der Mauszeiger in die Ecke muss und wie lange er dort verweilen soll. Für eine Ecke, die zu leicht auslöst, gelten eigene Einstellungen. Außerdem kann eine Ecke nur bei gedrückter Strg-Taste reagieren.` },
      ],
      shots: [
        { alt: `Einstellungen von LazySwitch`, cap: `Aktion, Erkennungsbereich und Verzögerung für jede Ecke.` },
        { alt: `LazySwitch-Menü im Infobereich`, cap: `Die Belegung jeder Ecke schnell über den Infobereich ändern.` },
      ],
      faq: [
        { q: `Was kann ich den einzelnen Ecken zuweisen?`, a: `Aufgabenansicht, Desktop anzeigen, Desktopsymbole ein- oder ausblenden sowie den Start von DeskHarbor, MemoPalette und Vireluno Capture.` },
        { q: `Sind die verknüpften Apps enthalten?`, a: `Nein. Installieren Sie die Apps, die Sie öffnen möchten, separat.` },
        { q: `Die Ecke löst sofort aus, sobald ich die Maus dorthin bewege.`, a: `Sie können die Ecke deaktivieren, Erkennungsbereich und Verzögerung pro Ecke ändern oder festlegen, dass sie nur bei gedrückter Strg-Taste reagiert.` },
        { q: `Worin unterscheidet sich LazySwitch von IconBlind?`, a: `Wenn Sie nur bequem die Desktopsymbole ein- und ausblenden möchten, nutzen Sie <a href="@iconblind">IconBlind</a>. LazySwitch kann das ebenfalls, aber per Mausbewegung in eine Bildschirmecke.` },
      ],
      related: [
        `Aus einer Ecke lassen sich die Palette von <a href="@deskharbor">DeskHarbor</a>, die Notizen von <a href="@memopalette">MemoPalette</a> und <a href="@vireluno">Vireluno Capture</a> öffnen. Jede App wird separat installiert.`,
        `<a href="@guides/hot-corner">Eine App per Mausbewegung in die Bildschirmecke öffnen</a>`,
      ],
    },

    it: {
      title: `LazySwitch | Un angolo dello schermo diventa una scorciatoia. | Studio Obara`,
      desc: `Aggiungi gli angoli attivi a Windows: sposta il mouse in un angolo dello schermo per aprire Visualizzazione attività, mostrare il desktop, mostrare o nascondere le icone del desktop o avviare un’app Studio Obara. Area, ritardo e tasto Ctrl configurabili per ogni angolo.`,
      category: `Angoli attivi`,
      tagline: `Un angolo dello schermo diventa una scorciatoia.`,
      lead: `Sposta il puntatore in un angolo per aprire Visualizzazione attività, mostrare il desktop, mostrare o nascondere le icone del desktop o avviare un’app Studio Obara.`,
      note: `Le app collegate vanno installate separatamente.`,
      heroAlt: `Impostazioni di LazySwitch: un’azione diversa per ogni angolo`,
      heroCap: `Un’azione diversa per ogni angolo`,
      featuresIntro: `Il gesto di spostare il mouse in un angolo può aprire Visualizzazione attività, eseguire azioni sul desktop o avviare le app che usi ogni giorno.`,
      features: [
        { h: `Un’azione a scelta per ogni angolo`, p: `Assegna un’azione a ciascuno dei quattro angoli. Gli angoli che non usi si possono disattivare, così il normale uso del mouse non viene disturbato.` },
        { h: `Azioni di Windows con il solo mouse`, p: `Basta spostare il mouse in un angolo per aprire Visualizzazione attività, mostrare il desktop o mostrare/nascondere le icone del desktop, senza passare alla tastiera.` },
        { h: `Integrazione con tre app Studio Obara`, p: `Apri la tavolozza di <a href="@deskharbor">DeskHarbor</a>, la finestra delle note di <a href="@memopalette">MemoPalette</a> o <a href="@vireluno">Vireluno Capture</a> da un angolo attivo. Ogni app si installa separatamente.`, hl: true },
        { h: `Impostazioni per evitare attivazioni accidentali`, p: `Imposta quanto deve entrare il puntatore nell’angolo e per quanto tempo deve restarci. Un angolo che si attiva troppo facilmente può avere impostazioni proprie. Puoi anche far reagire un angolo solo mentre tieni premuto Ctrl.` },
      ],
      shots: [
        { alt: `Impostazioni di LazySwitch`, cap: `Azione, area di rilevamento e ritardo per ogni angolo.` },
        { alt: `Menu di LazySwitch nell’area di notifica`, cap: `Cambia rapidamente l’assegnazione di ogni angolo dall’area di notifica.` },
      ],
      faq: [
        { q: `Cosa posso assegnare a ogni angolo?`, a: `Visualizzazione attività, Mostra desktop, mostra o nascondi le icone del desktop, oltre all’avvio di DeskHarbor, MemoPalette e Vireluno Capture.` },
        { q: `Le app collegate sono incluse?`, a: `No. Installa separatamente quelle che vuoi aprire.` },
        { q: `L’angolo si attiva subito quando sposto il mouse.`, a: `Puoi disattivare quell’angolo, modificare area di rilevamento e ritardo per ogni angolo oppure farlo reagire solo con il tasto Ctrl premuto.` },
        { q: `In cosa si differenzia da IconBlind?`, a: `Se ti serve solo un modo comodo per mostrare o nascondere le icone del desktop, usa <a href="@iconblind">IconBlind</a>. Anche LazySwitch può farlo, ma muovendo il mouse in un angolo dello schermo.` },
      ],
      related: [
        `Da un angolo attivo puoi aprire la tavolozza di <a href="@deskharbor">DeskHarbor</a>, le note di <a href="@memopalette">MemoPalette</a> e <a href="@vireluno">Vireluno Capture</a>. Ogni app si installa separatamente.`,
        `<a href="@guides/hot-corner">Aprire un’app spostando il mouse in un angolo dello schermo</a>`,
      ],
    },

    es: {
      title: `LazySwitch | Una esquina de la pantalla se convierte en un atajo. | Studio Obara`,
      desc: `Añade esquinas activas a Windows: mueve el ratón a una esquina de la pantalla para abrir la Vista de tareas, mostrar el escritorio, mostrar u ocultar los iconos del escritorio o iniciar una aplicación de Studio Obara. Área, retraso y tecla Ctrl configurables en cada esquina.`,
      category: `Esquinas activas`,
      tagline: `Una esquina de la pantalla se convierte en un atajo.`,
      lead: `Mueve el puntero a una esquina para abrir la Vista de tareas, mostrar el escritorio, mostrar u ocultar los iconos del escritorio o abrir una aplicación de Studio Obara.`,
      note: `Las aplicaciones vinculadas se instalan por separado.`,
      heroAlt: `Configuración de LazySwitch: una acción distinta para cada esquina`,
      heroCap: `Una acción distinta para cada esquina`,
      featuresIntro: `El gesto de mover el ratón a una esquina sirve para abrir la Vista de tareas, controlar el escritorio o iniciar las aplicaciones que usas a diario.`,
      features: [
        { h: `Una acción a tu medida en cada esquina`, p: `Asigna una acción a cada una de las cuatro esquinas. Las esquinas que no uses se pueden desactivar, para que el uso normal del ratón no se vea afectado.` },
        { h: `Acciones de Windows solo con el ratón`, p: `Basta con mover el ratón a una esquina para abrir la Vista de tareas, mostrar el escritorio o mostrar u ocultar los iconos del escritorio, sin tocar el teclado.` },
        { h: `Integración con tres aplicaciones de Studio Obara`, p: `Abre la paleta de <a href="@deskharbor">DeskHarbor</a>, la ventana de notas de <a href="@memopalette">MemoPalette</a> o <a href="@vireluno">Vireluno Capture</a> desde una esquina activa. Cada aplicación se instala por separado.`, hl: true },
        { h: `Ajustes para evitar activaciones accidentales`, p: `Define cuánto debe entrar el puntero en la esquina y cuánto tiempo debe permanecer. Una esquina que se activa con demasiada facilidad puede tener sus propios ajustes. También puedes hacer que una esquina solo responda mientras mantienes pulsada la tecla Ctrl.` },
      ],
      shots: [
        { alt: `Configuración de LazySwitch`, cap: `Acción, área de detección y retraso para cada esquina.` },
        { alt: `Menú de LazySwitch en el área de notificación`, cap: `Cambia rápidamente la asignación de cada esquina desde el área de notificación.` },
      ],
      faq: [
        { q: `¿Qué puedo asignar a cada esquina?`, a: `La Vista de tareas, mostrar el escritorio, mostrar u ocultar los iconos del escritorio, además de iniciar DeskHarbor, MemoPalette y Vireluno Capture.` },
        { q: `¿Se incluyen las aplicaciones vinculadas?`, a: `No. Instala por separado las que quieras abrir.` },
        { q: `La esquina se activa en cuanto muevo el ratón hacia ella.`, a: `Puedes desactivar esa esquina, cambiar el área de detección y el retraso de cada una, o hacer que solo responda con la tecla Ctrl pulsada.` },
        { q: `¿En qué se diferencia de IconBlind?`, a: `Si solo quieres una forma cómoda de mostrar u ocultar los iconos del escritorio, usa <a href="@iconblind">IconBlind</a>. LazySwitch también puede hacerlo, pero moviendo el ratón a una esquina de la pantalla.` },
      ],
      related: [
        `Desde una esquina activa puedes abrir la paleta de <a href="@deskharbor">DeskHarbor</a>, las notas de <a href="@memopalette">MemoPalette</a> y <a href="@vireluno">Vireluno Capture</a>. Cada aplicación se instala por separado.`,
        `<a href="@guides/hot-corner">Abrir una aplicación moviendo el ratón a una esquina de la pantalla</a>`,
      ],
    },

    "pt-BR": {
      title: `LazySwitch | Um canto da tela vira um atalho. | Studio Obara`,
      desc: `Adicione cantos ativos ao Windows: mova o mouse para um canto da tela para abrir a Visão de Tarefas, mostrar a área de trabalho, mostrar ou ocultar os ícones da área de trabalho ou iniciar um aplicativo da Studio Obara. Área, atraso e tecla Ctrl configuráveis em cada canto.`,
      category: `Cantos ativos`,
      tagline: `Um canto da tela vira um atalho.`,
      lead: `Mova o ponteiro para um canto para abrir a Visão de Tarefas, mostrar a área de trabalho, mostrar ou ocultar os ícones da área de trabalho ou abrir um aplicativo da Studio Obara.`,
      note: `Os aplicativos vinculados são instalados separadamente.`,
      heroAlt: `Configurações do LazySwitch: uma ação diferente para cada canto`,
      heroCap: `Uma ação diferente para cada canto`,
      featuresIntro: `O gesto de mover o mouse para um canto serve para abrir a Visão de Tarefas, controlar a área de trabalho ou iniciar os aplicativos que você usa todos os dias.`,
      features: [
        { h: `Uma ação à sua escolha em cada canto`, p: `Atribua uma ação a cada um dos quatro cantos. Os cantos que você não usa podem ser desativados, para não atrapalhar o uso normal do mouse.` },
        { h: `Ações do Windows só com o mouse`, p: `Basta mover o mouse para um canto para abrir a Visão de Tarefas, mostrar a área de trabalho ou mostrar/ocultar os ícones da área de trabalho, sem precisar usar o teclado.` },
        { h: `Integração com três aplicativos da Studio Obara`, p: `Abra a paleta do <a href="@deskharbor">DeskHarbor</a>, a janela de notas do <a href="@memopalette">MemoPalette</a> ou o <a href="@vireluno">Vireluno Capture</a> a partir de um canto ativo. Cada aplicativo é instalado separadamente.`, hl: true },
        { h: `Ajustes para evitar acionamentos acidentais`, p: `Defina até onde o ponteiro precisa entrar no canto e por quanto tempo deve permanecer. Um canto que dispara com facilidade demais pode ter ajustes próprios. Também é possível fazer um canto reagir somente enquanto você segura a tecla Ctrl.` },
      ],
      shots: [
        { alt: `Configurações do LazySwitch`, cap: `Ação, área de detecção e atraso para cada canto.` },
        { alt: `Menu do LazySwitch na área de notificação`, cap: `Altere rapidamente a atribuição de cada canto pela área de notificação.` },
      ],
      faq: [
        { q: `O que posso atribuir a cada canto?`, a: `A Visão de Tarefas, mostrar a área de trabalho, mostrar ou ocultar os ícones da área de trabalho, além de abrir o DeskHarbor, o MemoPalette e o Vireluno Capture.` },
        { q: `Os aplicativos vinculados estão incluídos?`, a: `Não. Instale separadamente os que você quiser abrir.` },
        { q: `O canto é acionado assim que eu movo o mouse para lá.`, a: `Você pode desativar esse canto, alterar a área de detecção e o atraso de cada um, ou fazê-lo reagir apenas com a tecla Ctrl pressionada.` },
        { q: `Qual é a diferença para o IconBlind?`, a: `Se você só quer uma forma prática de mostrar ou ocultar os ícones da área de trabalho, use o <a href="@iconblind">IconBlind</a>. O LazySwitch também faz isso, mas movendo o mouse para um canto da tela.` },
      ],
      related: [
        `A partir de um canto ativo você pode abrir a paleta do <a href="@deskharbor">DeskHarbor</a>, as notas do <a href="@memopalette">MemoPalette</a> e o <a href="@vireluno">Vireluno Capture</a>. Cada aplicativo é instalado separadamente.`,
        `<a href="@guides/hot-corner">Abrir um aplicativo movendo o mouse para um canto da tela</a>`,
      ],
    },

    pl: {
      title: `LazySwitch | Róg ekranu staje się skrótem. | Studio Obara`,
      desc: `Dodaj aktywne rogi do Windows: przesuń mysz do rogu ekranu, aby otworzyć Widok zadań, pokazać pulpit, pokazać lub ukryć ikony pulpitu albo uruchomić aplikację Studio Obara. Obszar, opóźnienie i klawisz Ctrl ustawisz osobno dla każdego rogu.`,
      category: `Aktywne rogi`,
      tagline: `Róg ekranu staje się skrótem.`,
      lead: `Przesuń wskaźnik do rogu, aby otworzyć Widok zadań, pokazać pulpit, pokazać lub ukryć ikony pulpitu albo uruchomić aplikację Studio Obara.`,
      note: `Powiązane aplikacje instaluje się osobno.`,
      heroAlt: `Ustawienia LazySwitch: osobna akcja dla każdego rogu`,
      heroCap: `Inna akcja dla każdego rogu`,
      featuresIntro: `Ruch myszy do rogu ekranu może otwierać Widok zadań, wykonywać akcje na pulpicie albo uruchamiać aplikacje używane na co dzień.`,
      features: [
        { h: `Własna akcja dla każdego rogu`, p: `Każdemu z czterech rogów możesz przypisać akcję. Nieużywane rogi można wyłączyć, dzięki czemu zwykła obsługa myszy nie jest zakłócana.` },
        { h: `Akcje Windows samą myszą`, p: `Wystarczy przesunąć mysz do rogu, aby otworzyć Widok zadań, pokazać pulpit albo pokazać lub ukryć ikony pulpitu — bez sięgania po klawiaturę.` },
        { h: `Współpraca z trzema aplikacjami Studio Obara`, p: `Z aktywnego rogu otworzysz paletę <a href="@deskharbor">DeskHarbor</a>, okno notatek <a href="@memopalette">MemoPalette</a> lub <a href="@vireluno">Vireluno Capture</a>. Każdą aplikację instaluje się osobno.`, hl: true },
        { h: `Ustawienia chroniące przed przypadkowym uruchomieniem`, p: `Ustaw, jak głęboko wskaźnik musi wejść w róg i jak długo ma tam pozostać. Róg, który reaguje zbyt łatwo, może mieć własne ustawienia. Możesz też sprawić, że róg zadziała tylko przy wciśniętym klawiszu Ctrl.` },
      ],
      shots: [
        { alt: `Ustawienia LazySwitch`, cap: `Akcja, obszar wykrywania i opóźnienie dla każdego rogu.` },
        { alt: `Menu LazySwitch w obszarze powiadomień`, cap: `Szybko zmieniaj przypisanie każdego rogu z obszaru powiadomień.` },
      ],
      faq: [
        { q: `Co mogę przypisać do poszczególnych rogów?`, a: `Widok zadań, pokazanie pulpitu, pokazanie lub ukrycie ikon pulpitu oraz uruchomienie DeskHarbor, MemoPalette i Vireluno Capture.` },
        { q: `Czy powiązane aplikacje są w zestawie?`, a: `Nie. Aplikacje, które chcesz otwierać, zainstaluj osobno.` },
        { q: `Róg uruchamia się od razu, gdy przesunę do niego mysz.`, a: `Możesz wyłączyć ten róg, zmienić obszar wykrywania i opóźnienie dla każdego rogu albo ustawić reakcję tylko przy wciśniętym klawiszu Ctrl.` },
        { q: `Czym różni się od IconBlind?`, a: `Jeśli chcesz tylko wygodnie pokazywać i ukrywać ikony pulpitu, użyj <a href="@iconblind">IconBlind</a>. LazySwitch też to potrafi, ale po przesunięciu myszy do rogu ekranu.` },
      ],
      related: [
        `Z aktywnego rogu otworzysz paletę <a href="@deskharbor">DeskHarbor</a>, notatki <a href="@memopalette">MemoPalette</a> i <a href="@vireluno">Vireluno Capture</a>. Każdą aplikację instaluje się osobno.`,
        `<a href="@guides/hot-corner">Otwieranie aplikacji przez przesunięcie myszy do rogu ekranu</a>`,
      ],
    },
  },
};
