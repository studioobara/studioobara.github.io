// guides-hot-corner: guide page copy (see docs/i18n/README.md).
export default {
  "key": "guides/hot-corner",
  "type": "guide",
  "about": [
    "LazySwitch"
  ],
  "langs": {
    "ja": {
      "title": "画面の四隅にマウスを移動するだけでアプリを開きたい | Studio Obara",
      "desc": "マウスを画面の四隅へ持っていくだけで、タスクビューやデスクトップ表示、アイコン表示の切り替え、別アプリの起動などを実行したいときは LazySwitch（ホットコーナー）が便利です。四隅ごとに動作・反応範囲・遅延を設定でき、連携する Studio Obara アプリは別途インストールが必要です。",
      "h1": "画面の四隅にマウスを移動するだけでアプリを開きたい",
      "body": [
        "マウスを画面の四隅へ持っていくだけで、特定の操作をしたいときは、<a href=\"@lazyswitch\">LazySwitch</a> が便利です。四隅には別々の動作を設定可能で使わない角はオフにできます。",
        "設定できるのは、タスクビュー、デスクトップの表示、デスクトップアイコンの表示と非表示、そして <a href=\"@deskharbor\">DeskHarbor</a> のパレット、<a href=\"@memopalette\">MemoPalette</a> のメモ画面、<a href=\"@vireluno\">Vireluno Capture</a> です。DeskHarbor、MemoPalette、Vireluno は LazySwitch に入っていませんので、別途インストールが必要です。",
        "反応する範囲と待ち時間は、角ごとに変えられます。Ctrl キーを押しているときだけ反応させることもできます。",
        "たとえば、左上をタスクビュー、右上を DeskHarbor、左下を MemoPalette、右下を Vireluno Capture。一例なので、四隅を全部使う必要はありません。",
        "<a href=\"@guides/desktop#hide\">デスクトップのアイコンを隠したい</a>ときは、<a href=\"@iconblind\">IconBlind</a> が便利です。<a href=\"@guides/desktop#open\">今すぐにデスクトップのアイコンをクリックしたい</a>ときは、DeskHarbor が便利です。開いたあとのファイル操作には DeskHarbor、撮った画面の注釈には Vireluno、メモの編集には MemoPalette が便利です。LazySwitch は、マウスを四隅へ置くと、そのアプリを開きます。"
      ],
      "faq": [
        {
          "q": "LazySwitch だけ入れればよいですか？",
          "a": "タスクビュー、デスクトップの表示、デスクトップアイコンの表示と非表示だけでよい場合は LazySwitch だけでよいです。連携アプリも呼び出したい場合は、DeskHarbor、MemoPalette、Vireluno を別途導入が必要です。"
        },
        {
          "q": "意図せず反応して困ります。",
          "a": "その角を無効（オフ）にするか、検出までの範囲、検出までの時間を変えてお試しください。また Ctrl キーを押しているときだけ反応する設定にすると誤動作は減ります。"
        },
        {
          "q": "「デスクトップを表示」と DeskHarbor は同じですか？",
          "a": "違います。Windows のデスクトップ表示と、DeskHarbor のパレットは別の動作です。パレットは、ウィンドウを最小化せずにアイコンを扱います。"
        },
        {
          "q": "メモ機能やキャプチャ機能も、LazySwitch に入っていますか？",
          "a": "入っていません。メモは MemoPalette、キャプチャは Vireluno を導入してください。"
        }
      ],
      "end": {
        "h2": "LazySwitchの機能を見る",
        "p": "四隅ごとに、動作のほか、検出までの範囲、検出までの時間を指定できます。",
        "btn": "LazySwitchを見る",
        "to": "lazyswitch"
      }
    },
    "en": {
      "title": "Open an app by moving the mouse to a screen corner | Studio Obara",
      "desc": "Hot corners for Windows: move the mouse into a screen corner to open Task View, show the desktop, or launch another app with LazySwitch. DeskHarbor, MemoPalette, and Vireluno are separate installs.",
      "h1": "Open an app by moving the mouse to a screen corner",
      "body": [
        "When you want a chosen action just by moving the pointer into a corner, <a href=\"@lazyswitch\">LazySwitch</a> is the app for that. Each corner can do something different, and unused corners can be off.",
        "You can set Task View, show desktop, show or hide desktop icons, the <a href=\"@deskharbor\">DeskHarbor</a> palette, the <a href=\"@memopalette\">MemoPalette</a> note, and <a href=\"@vireluno\">Vireluno Capture</a>. DeskHarbor, MemoPalette, and Vireluno are not inside LazySwitch. Install each one you want to open.",
        "How far into the corner the pointer must go, and how long it must stay, can differ per corner. You can also require Ctrl.",
        "One layout: Task View top-left, DeskHarbor top-right, MemoPalette bottom-left, Vireluno Capture bottom-right. You do not have to use every corner.",
        "When you want to <a href=\"@guides/desktop#hide\">hide desktop icons</a>, <a href=\"@iconblind\">IconBlind</a> is the app for that. When you want to <a href=\"@guides/desktop#open\">click a desktop icon right now</a>, DeskHarbor is the app for that. DeskHarbor is also the app for working with the files after that. Vireluno is the app for marks on a screenshot. MemoPalette is the app for editing a note. LazySwitch opens the app when you move the pointer into a corner."
      ],
      "faq": [
        {
          "q": "Is LazySwitch enough by itself?",
          "a": "Yes, if you only want Task View, show desktop, or show and hide desktop icons. To open the other apps as well, install DeskHarbor, MemoPalette, or Vireluno separately."
        },
        {
          "q": "A corner fires when I do not mean it.",
          "a": "Turn that corner off, or change how far in the pointer must go and how long it must stay. Requiring Ctrl also cuts down the accidents."
        },
        {
          "q": "Is “show desktop” the same as DeskHarbor?",
          "a": "No. Windows show-desktop and the DeskHarbor palette are different. The palette lets you use the icons without minimizing windows."
        },
        {
          "q": "Are notes and capture built into LazySwitch?",
          "a": "No. Install MemoPalette for notes and Vireluno for capture."
        }
      ],
      "end": {
        "h2": "See what LazySwitch does",
        "p": "Each corner has its own action, its own reach, and its own wait.",
        "btn": "Open LazySwitch",
        "to": "lazyswitch"
      }
    }
  }
};
