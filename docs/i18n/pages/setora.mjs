// Setora product page — ja + en in this file; other locales in translations/<lang>/setora.mjs
export default {
  key: "setora",
  name: "Setora",
  storeId: "9NPSQNP48NQG",
  icon: "setora.png",
  hero: { src: "setora-list-top.png" },
  shots: [
    { src: "setora-list-top.png", w: 1607, h: 1175 },
    { src: "setora-list-end.png", w: 1607, h: 1175 },
  ],
  langs: {
    ja: {
      title: "Setora | Windowsの設定を、困りごとの言葉で。 | Studio Obara",
      desc: "タッチやスナップで勝手に出る動き、キー確認メッセージ、タスクバーやスタートのおすすめ、エクスプローラーの拡張子表示など、Windows の組み込み設定を一覧から切り替えるアプリ Setora。設定アプリを探し回らず、23項目を日常の言葉で整理。Windows 10/11、Microsoft Store。",
      category: "Windows設定",
      tagline: "Windowsの設定を、困りごとの言葉で。",
      lead: "「便利なのに少し邪魔」と感じる Windows の動きを、困りごとの言葉で並べ、一覧から切り替えます。",
      note: "キーボードやマウスをこのアプリが監視・横取りすることはありません。切り替えても症状が必ず止まるとは限りません。メインウィンドウを閉じると終了します（トレイには残りません）。",
      heroAlt: "Setora のメイン画面。「勝手に画面が変わる・開く」のカテゴリと、タッチパッド・ウィジェットなどの行",
      heroCap: "困りごとの言葉で並んだ一覧（上段）",
      featuresIntro: "設定アプリの深い階層をたどらず、困りごとごとの行から Windows の組み込み設定を切り替えます。",
      features: [
        {
          h: "23の困りごとを1つの一覧で",
          p: "タッチパッドの3本指・4本指、ウィジェット、タスクバーの検索、スタートの位置、スナップ レイアウト、固定キーなどの確認メッセージ、Print Screen、Game Bar、拡張子表示、サインイン時の自動起動まで。",
          hl: true,
        },
        {
          h: "スイッチと、設定と同じ選択肢",
          p: "多くの行はオン・オフのスイッチです。タッチパッドのスワイプやタップ、タスクバーの検索、スタートの左／中央は、Windows の設定と同じ選択肢を右のボタンから選べます。",
        },
        {
          h: "再起動・サインアウトが必要な行は明示",
          p: "反映に PC の再起動やサインアウトが必要な行にはバッジが付きます。終了時に案内が出ることもあります。",
        },
        {
          h: "入力を横取りしない",
          p: "このアプリは、キーボードやマウスの入力を独自に監視したり横取りしたりしません。組み込みの Windows 設定を変更する方式です。",
        },
        {
          h: "11言語の表示",
          p: "アプリの設定から表示言語を選べます（未設定時は Windows の表示言語に従います）。",
        },
      ],
      shots: [
        {
          alt: "タッチパッドの3本指・4本指やウィジェットなど、スイッチとドロップダウンで切り替える行",
          cap: "設定アプリと同じ選択肢を、行の右から選べる項目もあります。",
        },
        {
          alt: "拡張子表示、スタートのおすすめ、ログイン時の自動起動など、一覧の下の方の行",
          cap: "再起動後に反映と出る行には、バッジで目印が付きます。",
        },
      ],
      faq: [
        {
          q: "スイッチをオンにすれば、必ず困った動きは止まりますか？",
          a: "必ずとは限りません。PC や Windows の版によって効かない行があること、マウス・キーボードなど別の原因で同じ症状が出ることもあります。",
        },
        {
          q: "キーボードやマウスを監視しますか？",
          a: "しません。組み込みの Windows 設定（レジストリなど）を変更するだけです。",
        },
        {
          q: "固定キーやフィルター キーそのものをオフにしますか？",
          a: "しません。確認メッセージが出るショートカットを止める行だけです。すでに固定キーを使っている場合はそのまま使えます。",
        },
        {
          q: "終了したあとも動き続けますか？",
          a: "メインウィンドウを閉じるとアプリは終了し、通知領域にも残りません。変更した設定は Windows 側に残ります。",
        },
        {
          q: "どこで入手できますか？",
          a: "Microsoft Store で配布しています。",
        },
      ],
      related: [
        "デスクトップアイコンをすっきり見せたいときは、<a href=\"@iconblind\">IconBlind</a> が便利です。",
        "画面の四隅から Windows の操作を呼び出すには、<a href=\"@lazyswitch\">LazySwitch</a> が便利です。",
        "<a href=\"@guides/active-window\">どのウィンドウがアクティブかわからない</a>",
      ],
    },
    en: {
      title: "Setora | Windows settings in everyday words. | Studio Obara",
      desc: "Setora lists built-in Windows settings—surprise touch and Snap behavior, key prompts, taskbar and Start clutter, hidden file extensions, and more—so you can change them from one list without digging through Settings. 23 rows on Windows 10 and 11. On Microsoft Store.",
      category: "Windows settings",
      tagline: "Windows settings in everyday words.",
      lead: "When a built-in Windows feature feels useful but in the way, pick the problem from a list and switch the setting.",
      note: "The app does not monitor or intercept keyboard or mouse input on its own. Turning a switch on does not guarantee the symptom will stop. Closing the main window quits the app; nothing stays in the notification area.",
      heroAlt: "Setora main window with the “Screen changes or opens by itself” category and touchpad rows",
      heroCap: "Problems worded for everyday use (top of the list)",
      featuresIntro: "Skip deep paths in Settings. Each row names a real annoyance and maps to the same built-in Windows setting.",
      features: [
        {
          h: "23 rows in one list",
          p: "Touchpad three- and four-finger gestures, Widgets, taskbar Search, Start alignment, Snap layouts and Assist, Sticky/Filter/Toggle Key prompts, Print Screen, Xbox Game Bar, file extensions, sign-in app restart, and more.",
          hl: true,
        },
        {
          h: "Switches and Settings-matched choices",
          p: "Most rows use on/off switches. Touchpad swipes and taps, taskbar Search, and Start left vs. center use the same choices as Windows Settings on the button to the right.",
        },
        {
          h: "Restart and sign-out badges",
          p: "Rows that need a PC restart or sign-out show a badge. You may see a prompt when you exit.",
        },
        {
          h: "No input hooking",
          p: "Setora does not install its own keyboard or mouse hooks. It changes built-in Windows settings.",
        },
        {
          h: "Eleven UI languages",
          p: "Pick display language in app settings, or follow Windows when unset.",
        },
      ],
      shots: [
        {
          alt: "Rows for touchpad gestures, Widgets, and similar—with switches and dropdowns",
          cap: "Some rows use the same choices as Windows Settings on the button to the right.",
        },
        {
          alt: "Lower rows: file extensions, Start recommendations, apps opening at sign-in",
          cap: "Rows that need a restart show a badge.",
        },
      ],
      faq: [
        {
          q: "If I turn a switch on, will the problem always stop?",
          a: "Not always. Some rows may not apply on your PC or Windows version, or the same symptom may have another cause—including your mouse or keyboard.",
        },
        {
          q: "Does it watch my keyboard or mouse?",
          a: "No. It only changes built-in Windows settings (including registry values Windows already uses).",
        },
        {
          q: "Does it turn Sticky Keys or Filter Keys off?",
          a: "No. Those rows only stop the shortcut that shows the confirmation prompt. If you already use Sticky Keys, it keeps working.",
        },
        {
          q: "Does it keep running after I close it?",
          a: "Closing the main window exits the app. Your Windows settings stay as you left them.",
        },
        {
          q: "Where can I get it?",
          a: "Microsoft Store.",
        },
      ],
      related: [
        "To show or hide desktop icons quickly, see <a href=\"@iconblind\">IconBlind</a>.",
        "For hot corners that open Windows actions and other Studio Obara apps, see <a href=\"@lazyswitch\">LazySwitch</a>.",
        "<a href=\"@guides/active-window\">You cannot tell which window is active</a>",
      ],
    },
  },
};