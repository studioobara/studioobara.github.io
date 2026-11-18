/**
 * One-off patches: extend meta desc/title in i18n .mjs sources (Bing / snippet length).
 * Run: node scripts/apply-seo-patches.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const I18N = path.join(ROOT, "docs", "i18n");

/** file relative to docs/i18n/pages or translations/<lang>/ — key is exact old desc string */
const descPatches = [
  // --- pages (ja) ---
  ["pages/home.mjs", "日常の作業で不便に感じることを、小さなWindowsアプリにしています。", "日常の作業で不便に感じることを、小さなWindowsアプリにしています。マウスカーソルを見つける、どのウィンドウがアクティブか分かる、デスクトップアイコンを隠す、スクリーンショットに注釈を付ける——CursorBeacon、FocusAura、IconBlind、Vireluno などで、Windows のデスクトップを少し快適にします。"],
  ["pages/guides-index.mjs", "Windows をもっと快適に、もっと便利に。", "Windows のデスクトップを、不便にせず見やすくするガイド一覧です。アイコンを隠す、カーソルを探す、アクティブなウィンドウを見分ける、スクリーンショットに矢印や文字を付ける、画面の四隅から操作する——よくある困りごとへの解決策を Studio Obara のアプリとあわせて紹介します。"],
  ["pages/cursorbeacon.mjs", "マウスをすばやく振ると、カーソルの位置を視覚効果でお知らせ。広い画面や複数モニターでの作業に役立ちます。", "マウスをすばやく振ると、カーソルの位置をパルスや光の飛散などの視覚効果でお知らせします。広い画面や複数モニターでマウスカーソルを見失ったときに便利です。ショートカットでカーソルを現在のモニター中央へ呼び出せます。Windows 10/11 向けの CursorBeacon。"],
  ["pages/memopalette.mjs", "1つのテキストファイルを、複数のメモのように使える。見出しで整理し、必要なときにすぐ呼び出せるメモツールです。", "1つのテキストファイルを、複数のメモのように使える Windows メモツールです。見出しで整理し、折りたたみやジャンプで必要な部分へすぐ移動。オフラインで動き、アカウント不要。スマートフォンからの参照・追記にも対応する MemoPalette。"],
  ["pages/nightveil.mjs", "スリープ防止、黒画面表示、離席モードなどをタスクトレイから切り替え。用途に応じてPCの状態を管理できます。", "スリープ防止、黒画面表示、離席モードなどをタスクトレイから切り替える Windows ユーティリティです。作業中だけ画面オフを抑えたり、アプリを動かしたまま画面だけ暗くしたり、対象モニターを選んで状態を管理できる NightVeil。"],
  ["pages/iconblind.mjs", "デスクトップアイコンの表示と非表示をワンタッチで切り替えます。普段は壁紙をすっきり見せて、必要なときだけアイコンを呼び出せます。", "デスクトップアイコンの表示と非表示を、トレイのクリック・デスクトップのダブルクリック・ショートカットでワンタッチ切り替え。Windows 標準の「デスクトップアイコンを表示する」設定を使うため、壁紙をすっきり見せながら必要なときだけアイコンを呼び出せます。"],
  ["pages/deskharbor.mjs", "ウィンドウを最小化しなくても、デスクトップのファイルやショートカットにアクセス。いつものアイコンを小さなパレットで扱えます。", "ウィンドウを最小化しなくても、デスクトップのファイルやショートカットにアクセスできる Windows ツールです。いつものデスクトップアイコンを小さなパレットから起動・コピー・名前変更。仮想デスクトップや複数モニターにも対応する DeskHarbor。"],
  ["pages/vireluno.mjs", "画面キャプチャから注釈・画像編集・OCRまで。通常のPNGとして使いながら注釈を再編集できる「Vireluno PNG」にも対応しています。", "画面キャプチャから矢印や文字の注釈、画像編集、OCRまでを一つの Windows アプリで。注釈をあとから直せる「Vireluno PNG」は普通の PNG としても使えます。モザイクや黒塗り、PDF のサムネイル選択にも対応する Vireluno。"],
  ["pages/guides-desktop.mjs", "アイコンを隠すなら IconBlind、作業中のアプリを最小化せずにデスクトップアイコンを使うなら DeskHarbor、モニターの四隅を便利に使うなら LazySwitch が便利です。", "デスクトップのアイコンを隠したい、作業中のアプリを最小化せずにアイコンをクリックしたい、画面の四隅で操作したい——そんなときは IconBlind、DeskHarbor、LazySwitch が便利です。Windows のデスクトップを見やすく保ちながら、いつもの作業を妨げない使い方を紹介します。"],
  ["pages/guides-nightveil.mjs", "作業中だけスリープや画面オフを抑えたい場合は NightVeil が便利です。アプリを動かしたまま画面だけ黒くしたい場合も、NightVeil をご利用ください。", "作業中だけスリープや画面オフを抑えたい、ダウンロードや処理のあいだ PC を起きたままにしたい——そのようなときは NightVeil が便利です。アプリを終了せず画面だけ黒くしたい場合（スクリーンセーバーの代わり）にも、タスクトレイから切り替えられます。"],
  ["pages/guides-find-cursor.mjs", "大きいモニターや複数の画面でマウスカーソルを見失うとき。マウスカーソルを画面の中央に戻したいときは、CursorBeacon が便利です。", "大きいモニターや複数画面でマウスカーソルを見失うときは、マウスを振って位置を表示する CursorBeacon が便利です。カーソルを現在のモニターの中央へ戻すショートカットも使えます。Windows 10/11 で広いデスクトップ作業向けの解決策です。"],
  ["pages/guides-active-window.mjs", "ウィンドウをいくつも開いていると、どれがアクティブか、どのウィンドウにフォーカスがあるのか、わからなくなることがあります。そのようなときは FocusAura が便利です。", "Excel など Office アプリを複数開いていると、どのウィンドウがアクティブか分かりにくくなることがあります。FocusAura はアクティブなウィンドウをオーラやネオンリングで強調し、それ以外を暗くできます。Windows 10/11 で「今どの画面に入力しているか」を見失わないためのガイドです。"],
  ["pages/guides-hot-corner.mjs", "マウスを画面の四隅へ持っていくだけで、特定の操作をしたいときは、LazySwitch が便利です。連携アプリは別途インストールが必要です。", "マウスを画面の四隅へ持っていくだけで、タスクビューやデスクトップ表示、アイコン表示の切り替え、別アプリの起動などを実行したいときは LazySwitch（ホットコーナー）が便利です。連携する Studio Obara アプリは別途インストールが必要です。"],
  ["pages/guides-screenshot.mjs", "綺麗に矢印や線を描き、矢印や番号をあとから直したりしたい場合は、Vireluno が便利です。Skitch（スキッチ）のような手軽さを目標に Vireluno を開発しました。", "スクリーンショットにきれいな矢印や線を描き、あとから矢印や番号を直したい場合は Vireluno が便利です。Skitch のような手軽さを目標に開発した Windows 向けの注釈ツール。矢印・連番・テキストを付けて送付や資料化する手順を紹介します。"],
  // focusaura / lazyswitch (embedded langs in pages)
  ["pages/focusaura.mjs", "アクティブなウィンドウの周囲をやわらかな光や枠線で強調。いくつも開いたウィンドウから、いま使っている画面を見つけやすくします。", "Windows 10/11 でアクティブなウィンドウの周囲をやわらかな光やネオンリングで強調。いくつも開いたウィンドウのうち、いま入力している画面を見つけやすくします。作業中以外を暗くする集中モードも。FocusAura の機能と使い方。"],
  ["pages/focusaura.mjs", "在 Windows 10/11 上，用柔和的光晕或霓虹边框高亮当前活动窗口，还可将其余屏幕调暗。窗口再多，也能一眼找到正在使用的那个。", "在 Windows 10/11 上，用柔和光晕或霓虹边框高亮当前活动窗口，并可将其余屏幕调暗。多窗口办公时也能一眼找到正在输入的窗口。FocusAura 支持集中模式，适合 Excel 等 Office 多开场景。"],
  ["pages/focusaura.mjs", "在 Windows 10/11 上，以柔和的光暈或霓虹外框醒目標示目前使用中的視窗，並可將其餘畫面調暗。視窗再多，也能一眼找到正在操作的那一個。", "在 Windows 10/11 上，以柔和光暈或霓虹外框醒目標示使用中視窗，並可將其餘畫面調暗。多視窗工作時也能一眼找到正在輸入的視窗。FocusAura 支援集中模式，適合 Excel 等 Office 多開情境。"],
  ["pages/focusaura.mjs", "Windows 10/11에서 지금 작업 중인 활성 창 주위를 은은한 오라나 네온 링으로 강조합니다. 나머지 화면은 어둡게 처리할 수 있어, 창이 여러 개 열려 있어도 현재 창을 한눈에 찾을 수 있습니다.", "Windows 10/11에서 활성 창 주위를 오라나 네온 링으로 강조하고 나머지 화면은 어둡게 할 수 있습니다. Excel 등 Office 창을 여러 개 열어도 지금 입력 중인 창을 한눈에 찾을 수 있는 FocusAura 기능과 사용법 안내입니다."],
  ["pages/lazyswitch.mjs", "マウスを画面の四隅へ移動するだけで、タスクビューの表示やデスクトップの表示、デスクトップアイコンの表示/非表示、Studio Obaraの対応アプリを呼び出せるホットコーナーツールです。", "マウスを画面の四隅へ移動するだけで、タスクビュー、デスクトップ表示、デスクトップアイコンの表示/非表示、Studio Obara アプリの起動などを呼び出せる Windows 向けホットコーナーツール LazySwitch。各コーナーの反応範囲・遅延・Ctrl 条件も設定できます。"],
  ["pages/lazyswitch.mjs", "只需把鼠标移到屏幕角落，就能打开任务视图、显示桌面、显示/隐藏桌面图标，或启动 Studio Obara 的应用。每个角落都可单独设置触发范围、等待时间，以及是否需要按住 Ctrl 键。适用于 Windows 10/11。", "只需把鼠标移到屏幕角落，就能打开任务视图、显示桌面、显示/隐藏桌面图标，或启动 Studio Obara 应用。LazySwitch 为 Windows 10/11 添加热角，每个角落可设触发范围、等待时间与 Ctrl 条件，类似 macOS 热角的操作习惯。"],
  ["pages/lazyswitch.mjs", "只要把滑鼠移到螢幕角落，就能開啟工作檢視、顯示桌面、顯示／隱藏桌面圖示，或啟動 Studio Obara 的應用程式。每個角落都能個別設定觸發範圍、等待時間，以及是否需要按住 Ctrl 鍵。適用於 Windows 10/11。", "只要把滑鼠移到螢幕角落，就能開啟工作檢視、顯示桌面、顯示或隱藏桌面圖示，或啟動 Studio Obara 應用程式。LazySwitch 為 Windows 10/11 加入觸發角，每個角落可設定範圍、延遲與 Ctrl 條件，操作感接近 macOS 熱角。"],
  // --- translations zh-Hans / zh-Hant / ko / fr ---
  ["translations/zh-Hans/home.mjs", "把日常使用电脑时的不便，做成一个个小巧的 Windows 应用：找鼠标指针、看清活动窗口、隐藏桌面图标、截图标注等。", "把日常使用电脑时的小不便，做成小巧实用的 Windows 应用：找鼠标指针、高亮活动窗口、隐藏桌面图标、截图加标注、热角快捷操作等，让桌面更好用又不添麻烦。"],
  ["translations/zh-Hant/home.mjs", "把日常工作中的小小不便，做成小巧實用的 Windows 應用程式。找滑鼠游標、標示使用中視窗、隱藏桌面圖示、截圖加標註，一次解決。", "把日常工作中的小小不便，做成小巧實用的 Windows 應用程式：找滑鼠游標、標示使用中視窗、隱藏桌面圖示、截圖加標註、觸發角快捷操作等，讓桌面更好用又不添麻煩。"],
  ["translations/ko/home.mjs", "마우스 커서 찾기, 활성 창 강조, 바탕 화면 아이콘 숨기기, 스크린샷 주석까지. 일상 작업의 불편함을 해결하는 작은 Windows 앱을 만듭니다.", "마우스 커서 찾기, 활성 창 강조, 바탕 화면 아이콘 숨기기, 스크린샷 주석, 핫 코너까지. 일상 작업의 작은 불편을 해결하는 Studio Obara의 Windows 유틸리티 모음입니다. 데스크톱을 예쁘게 정리하면서도 작업을 방해하지 않습니다."],
  ["translations/zh-Hans/guides-index.mjs", "让 Windows 更舒适、更好用。", "更舒适的 Windows 桌面：隐藏图标、查找光标、看清活动窗口、截图加标注、热角打开应用——按场景整理的使用指南，并搭配 Studio Obara 应用说明。"],
  ["translations/zh-Hant/guides-index.mjs", "讓 Windows 更舒適、更好用。", "更舒適的 Windows 桌面：隱藏圖示、尋找游標、標示使用中視窗、截圖加標註、觸發角開啟應用——依情境整理的使用指南，並搭配 Studio Obara 應用說明。"],
  ["translations/fr/guides-index.mjs", "Rendez Windows plus confortable et plus pratique.", "Guides pour un Bureau Windows plus clair sans perdre en confort : masquer les icônes, retrouver le curseur, repérer la fenêtre active, annoter une capture ou lancer une action depuis un coin d’écran. Apps Studio Obara."],
  ["translations/zh-Hans/iconblind.mjs", "一键切换桌面图标的显示与隐藏。平时让壁纸干净清爽，需要时再把图标调出来。", "一键切换 Windows 桌面图标的显示与隐藏。托盘点击、桌面空白处双击或快捷键均可操作，使用系统自带的显示桌面图标设置，平时壁纸干净，需要时再调出图标。IconBlind。"],
  ["translations/zh-Hant/iconblind.mjs", "一鍵切換桌面圖示的顯示與隱藏。平常讓桌布乾淨清爽，需要時再叫出圖示。可用系統匣、連按兩下或快速鍵操作。", "一鍵切換 Windows 桌面圖示的顯示與隱藏。系統匣、桌面空白連按兩下或快速鍵皆可。採用系統內建的顯示桌面圖示設定，平常桌布清爽，需要時再叫出圖示。IconBlind。"],
  ["translations/zh-Hans/nightveil.mjs", "在任务栏托盘中切换防止睡眠、黑屏显示、离开模式等功能，按用途管理电脑的状态。", "在任务栏托盘切换防止睡眠、黑屏显示、离开模式等，按用途管理 Windows 电脑状态。作业时只阻止睡眠、下载时不关屏，或在应用继续运行时将屏幕变暗。NightVeil 功能说明。"],
  ["translations/zh-Hant/nightveil.mjs", "從系統匣切換防止睡眠、黑畫面顯示、暫離模式等功能，可依用途管理電腦的狀態。", "從系統匣切換防止睡眠、黑畫面、暫離模式等，依用途管理 Windows 電腦狀態。工作時只阻止睡眠、下載時不關螢幕，或應用程式繼續執行時將畫面變暗。NightVeil 功能說明。"],
  ["translations/zh-Hans/deskharbor.mjs", "无需最小化窗口，就能访问桌面上的文件和快捷方式。在小巧的面板中，直接使用你熟悉的桌面图标。", "无需最小化当前窗口，就能通过小面板访问并操作真实的桌面文件与快捷方式。适合多窗口办公或 Excel 最大化时使用，支持虚拟桌面与多显示器。Windows 工具 DeskHarbor。"],
  ["translations/zh-Hant/deskharbor.mjs", "不必最小化視窗，就能存取桌面上的檔案與捷徑。把平常用的桌面圖示，放進一個小巧的面板中操作。", "不必最小化目前視窗，就能透過小巧面板存取並操作真實的桌面檔案與捷徑。適合多視窗工作或 Excel 最大化時使用，支援虛擬桌面與多螢幕。Windows 工具 DeskHarbor。"],
  ["translations/zh-Hans/cursorbeacon.mjs", "在大屏幕或多显示器上找不到鼠标指针时，快速晃动鼠标，就会用特效标出指针位置。可选脉冲、光点飞散等效果，也能用快捷键呼出指针。", "在大屏或多显示器上找不到鼠标指针时，快速晃动鼠标，以脉冲、光点飞散等特效标出位置。Windows 10/11 可用，快捷键还能把指针唤到当前显示器中央。CursorBeacon 产品说明。"],
  ["translations/zh-Hant/cursorbeacon.mjs", "快速晃動滑鼠，就以視覺特效顯示游標位置。大螢幕或多螢幕找不到滑鼠游標時很實用，可選脈衝、光點飛散等多種特效，也能用快速鍵叫出游標。", "大螢幕或多螢幕上找不到滑鼠游標時，快速晃動滑鼠，以脈衝、光點飛散等特效顯示位置。適用 Windows 10/11，快速鍵還可把游標叫到目前螢幕中央。CursorBeacon 產品說明。"],
  ["translations/ko/cursorbeacon.mjs", "마우스를 빠르게 흔들면 커서 위치를 시각 효과로 알려 줍니다. 넓은 화면이나 멀티 모니터에서 마우스 포인터를 놓쳤을 때 도움이 됩니다.", "마우스를 빠르게 흔들면 펄스·빛 흩어짐 등 시각 효과로 포인터 위치를 알려 줍니다. 넓은 화면·멀티 모니터에서 유용하며, 단축키로 현재 모니터 중앙에 커서를 불러올 수 있습니다. Windows 10/11용 CursorBeacon."],
  ["translations/ko/iconblind.mjs", "바탕 화면 아이콘 표시와 숨기기를 한 번에 전환합니다. 평소에는 배경 화면을 깔끔하게 보고, 필요할 때만 아이콘을 표시합니다.", "Windows 바탕 화면 아이콘 표시·숨기기를 트레이 클릭, 바탕 화면 더블클릭, 단축키로 전환합니다. 기본 ‘바탕 화면 아이콘 표시’ 설정을 사용해 평소엔 배경만 보이고 필요할 때 아이콘을 켤 수 있는 IconBlind입니다."],
  ["translations/ko/deskharbor.mjs", "창을 최소화하지 않고도 바탕 화면의 파일과 바로 가기에 접근합니다. 평소 쓰던 바탕 화면 아이콘을 작은 팔레트에서 다룹니다.", "창을 최소화하지 않고 바탕 화면 파일·바로 가기를 작은 팔레트에서 실행·복사·이름 변경할 수 있습니다. 여러 창을 켠 상태나 Excel 전체 화면에서도 유용하며 가상 데스크톱·다중 모니터를 지원하는 DeskHarbor입니다."],
  ["translations/ko/nightveil.mjs", "절전 방지, 검은 화면 표시, 자리 비움 모드 등을 시스템 트레이에서 전환합니다. 용도에 맞게 PC의 상태를 관리할 수 있습니다.", "작업 중 절전·화면 끔 방지, 앱을 종료하지 않고 화면만 검게 하기, 자리 비움 모드 등을 트레이에서 전환해 PC 상태를 관리하는 NightVeil입니다. 대상 모니터 선택도 가능합니다."],
  ["translations/ko/memopalette.mjs", "텍스트 파일 하나를 여러 개의 메모처럼 쓰는 Windows 메모 프로그램입니다. 제목으로 정리하고, 필요할 때 바로 불러옵니다.", "텍스트 파일 하나를 여러 메모처럼 쓰고, 제목으로 정리·접기·점프할 수 있는 오프라인 Windows 메모 도구입니다. 계정 없이 동작하며 스마트폰에서 참조·추가도 가능한 MemoPalette입니다."],
  ["translations/ko/vireluno.mjs", "화면 캡처부터 주석, 이미지 편집, OCR까지. 일반 PNG로 쓰면서 주석을 다시 편집할 수 있는 ‘Vireluno PNG’도 지원합니다.", "화면 캡처와 화살표·텍스트 주석, 이미지 편집, OCR을 한 앱에서 처리합니다. 일반 PNG로 저장하면서 주석을 다시 편집하는 Vireluno PNG, 모자이크·검은 가림, PDF 썸네일 선택까지 지원하는 Vireluno."],
  ["translations/zh-Hans/vireluno.mjs", "从屏幕截图到标注、图片编辑、OCR 文字识别一站完成。还支持“Vireluno PNG”：既是普通 PNG 图片，又能随时重新编辑标注。", "从屏幕截图到箭头文字标注、图片编辑、OCR 一站完成。Vireluno PNG 可当普通 PNG 使用又能随时重编标注，还支持马赛克、黑块遮挡与 PDF 缩略图选页。Windows 注解工具 Vireluno。"],
  ["translations/zh-Hant/vireluno.mjs", "從螢幕擷取到標註、圖片編輯、OCR 文字辨識一次完成。支援可當一般 PNG 使用、又能重新編輯標註的「Vireluno PNG」。", "從螢幕擷取到箭頭文字標註、圖片編輯、OCR 一次完成。Vireluno PNG 可當一般 PNG 又能隨時重編標註，並支援馬賽克、黑塊遮罩與 PDF 縮圖選頁。Windows 標註工具 Vireluno。"],
  ["translations/zh-Hans/memopalette.mjs", "把一个文本文件当作多条便笺来用，按标题整理，需要时一键呼出。无需账号、完全离线的 Windows 便笺工具。", "把一个文本文件当作多条便笺来用，按标题整理、折叠与跳转，需要时一键呼出。无需账号、完全离线工作的 Windows 快速便笺 MemoPalette，也可从智能手机查看与追记。"],
  ["translations/zh-Hant/memopalette.mjs", "把單一文字檔當成多則筆記使用。以標題整理，需要時立刻叫出的 Windows 快速筆記工具，離線可用、免註冊帳號。", "把單一文字檔當成多則筆記使用，以標題整理、摺疊與跳轉，需要時立刻叫出。免帳號、完全離線的 Windows 快速筆記 MemoPalette，亦可從智慧型手機查看與追記。"],
  ["translations/zh-Hans/guides-desktop.mjs", "想隐藏桌面图标，用 IconBlind；想在不最小化当前应用的情况下使用桌面图标，用 DeskHarbor；想用好屏幕四角，用 LazySwitch。", "想隐藏桌面图标用 IconBlind；不最小化当前应用就点击真实桌面图标用 DeskHarbor；想把操作放在屏幕四角用 LazySwitch。在 Windows 上让桌面更整洁又不影响日常工作的做法。"],
  ["translations/zh-Hant/guides-desktop.mjs", "想隱藏桌面圖示，用 IconBlind；想在不最小化工作中應用程式的情況下使用桌面圖示，用 DeskHarbor；想善用螢幕四角，用 LazySwitch。", "想隱藏桌面圖示用 IconBlind；不最小化工作中應用程式就點真實桌面圖示用 DeskHarbor；想把操作放在螢幕四角用 LazySwitch。在 Windows 上讓桌面更整潔又不影響日常工作的做法。"],
  ["translations/zh-Hans/guides-active-window.mjs", "打开的窗口一多，就容易分不清哪个是当前活动窗口、焦点在哪个窗口里。这时可以用 FocusAura 高亮活动窗口。", "Office 或 Excel 窗口开多了，很难看出哪个是当前活动窗口。FocusAura 用光晕或霓虹边框强调活动窗口，还可把其余区域调暗。Windows 10/11 多窗口办公指南。"],
  ["translations/zh-Hant/guides-active-window.mjs", "開了很多視窗時，常會搞不清楚哪個是使用中的視窗、哪個視窗取得了焦點。這種時候，建議使用 FocusAura。", "Office 或 Excel 視窗開多了，很難看出哪個是使用中視窗。FocusAura 以光暈或霓虹外框強調使用中視窗，並可將其餘區域調暗。Windows 10/11 多視窗工作指南。"],
  ["translations/zh-Hans/guides-find-cursor.mjs", "大屏幕或多显示器上找不到鼠标指针时，晃动鼠标，CursorBeacon 会标出位置。想把鼠标指针移回屏幕中央时，也可以用快捷键。", "大屏或多显示器上找不到鼠标指针时，晃动鼠标 CursorBeacon 会以特效标出位置，快捷键还可把指针移到当前屏幕中央。适合 Windows 10/11 宽屏桌面工作的指南。"],
  ["translations/zh-Hant/guides-find-cursor.mjs", "大螢幕或多螢幕上找不到滑鼠游標時，快速晃動滑鼠，CursorBeacon 會標出位置。想把滑鼠游標移回畫面中央時，也可以用快速鍵。", "大螢幕或多螢幕上找不到滑鼠游標時，晃動滑鼠 CursorBeacon 會以特效標出位置，快速鍵還可把游標移到目前螢幕中央。適合 Windows 10/11 寬螢幕工作的指南。"],
  ["translations/ko/guides-find-cursor.mjs", "큰 모니터나 여러 화면에서 마우스 커서를 놓칠 때. 마우스 커서를 화면 중앙으로 되돌리고 싶을 때는 CursorBeacon이 편리합니다.", "큰 모니터나 멀티 모니터에서 마우스 커서를 놓쳤을 때 마우스를 흔들면 CursorBeacon이 위치를 보여 줍니다. 단축키로 현재 화면 중앙으로 돌릴 수도 있는 Windows 10/11용 가이드입니다."],
  ["translations/ko/guides-active-window.mjs", "창을 여러 개 열어 두면 어느 창이 활성 창인지, 어느 창에 포커스가 있는지 헷갈릴 때가 있습니다. 그럴 때 FocusAura가 편리합니다.", "Excel 등 Office 창을 여러 개 열어두면 활성 창을 구분하기 어렵습니다. FocusAura가 오라·네온 링으로 활성 창을 강조하고 나머지를 어둡게 할 수 있는 Windows 10/11 가이드입니다."],
  ["translations/zh-Hans/guides-hot-corner.mjs", "想把鼠标移到屏幕四角就执行特定操作，可以用 LazySwitch，为 Windows 添加触发角（热角）。联动的应用需要另外安装。", "想把鼠标移到屏幕四角就执行任务视图、显示桌面等操作时，LazySwitch 可为 Windows 10/11 添加热角。每角可设范围与延迟，联动的 Studio Obara 应用需另外安装。"],
  ["translations/zh-Hant/guides-hot-corner.mjs", "想只要把滑鼠移到螢幕四角，就執行特定操作，建議使用 LazySwitch（Windows 熱角）。連動的應用程式需另行安裝。", "想把滑鼠移到螢幕四角就執行工作檢視、顯示桌面等操作時，LazySwitch 可為 Windows 10/11 加入觸發角。各角可設範圍與延遲，連動的 Studio Obara 應用需另行安裝。"],
  ["translations/ko/guides-hot-corner.mjs", "마우스를 화면 모서리로 가져가기만 해서 원하는 동작을 실행하고 싶다면 핫 코너 도구 LazySwitch가 편리합니다.", "마우스를 화면 모서리로 옮기기만 해 Task View, 바탕 화면 표시 등을 실행하려면 LazySwitch 핫 코너가 편리합니다. Windows 10/11에서 모서리별 범위·지연을 설정할 수 있으며 연동 앱은 별도 설치가 필요합니다."],
  ["translations/zh-Hans/guides-nightveil.mjs", "若只想在工作时防止睡眠和屏幕关闭，NightVeil 很实用。若要在应用继续运行时把屏幕变暗，请使用 NightVeil。", "只在工作时阻止睡眠与屏幕关闭、或下载时保持唤醒，可用 NightVeil。应用继续运行时把屏幕变暗代替屏保也可在托盘一键切换。Windows 电源与屏幕管理指南。"],
  ["translations/zh-Hant/guides-nightveil.mjs", "若只想在工作時防止睡眠與螢幕關閉，NightVeil 很實用。若要在應用程式繼續執行時把螢幕變暗，請使用 NightVeil。", "只在工作時阻止睡眠與螢幕關閉、或下載時保持喚醒，可用 NightVeil。應用程式繼續執行時將畫面變暗代替螢幕保護程式也可在系統匣切換。Windows 電源與螢幕管理指南。"],
  ["translations/ko/guides-nightveil.mjs", "작업하는 동안만 절전이나 화면 꺼짐을 막고 싶다면 NightVeil이 편리합니다. 앱은 계속 실행한 채 화면만 검게 하고 싶을 때도 NightVeil을 이용해 보세요.", "작업 중에만 절전·화면 꺼짐을 막거나, 다운로드 중 PC를 깨워 두려면 NightVeil이 편리합니다. 앱을 종료하지 않고 화면만 검게 하는 방법도 트레이에서 전환할 수 있는 가이드입니다."],
  ["translations/zh-Hans/guides-screenshot.mjs", "想画出整齐的箭头和线条，并能事后修改箭头和序号，可以用 Vireluno。Vireluno 以 Skitch 般的轻松上手为目标开发。", "想在截图上画整齐箭头与线条，且事后能改箭头与序号，可用 Vireluno。以 Skitch 般轻松标注为目标开发的 Windows 截图注解指南，介绍安装与基本操作。"],
  ["translations/zh-Hant/guides-screenshot.mjs", "想畫出漂亮的箭頭和線條，並能事後修改箭頭與編號，建議使用 Vireluno。我們以 Skitch 般的輕鬆好上手為目標開發。", "想在截圖上畫整齊箭頭與線條，且事後能改箭頭與編號，建議 Vireluno。以 Skitch 般輕鬆標註為目標開發的 Windows 截圖標註指南，介紹安裝與基本操作。"],
  ["translations/ko/guides-screenshot.mjs", "화살표와 선을 깔끔하게 그리고, 화살표나 번호를 나중에 고치고 싶다면 Vireluno가 편리합니다. Skitch(스키치)처럼 간편한 주석을 목표로 만들었습니다.", "화살표와 선을 깔끔하게 그리고 번호를 나중에 고치려면 Vireluno가 편리합니다. Skitch처럼 빠르게 스크린샷에 주석을 달 수 있는 Windows 10/11 가이드로 기본 사용법과 Vireluno 소개입니다."],
  ["translations/ko/guides-desktop.mjs", "아이콘을 숨기려면 IconBlind, 작업 중인 앱을 최소화하지 않고 바탕 화면 아이콘을 쓰려면 DeskHarbor, 화면 모서리를 활용하려면 LazySwitch가 편리합니다.", "아이콘 숨기기는 IconBlind, 최소화 없이 바탕 화면 아이콘 클릭은 DeskHarbor, 화면 모서리 활용은 LazySwitch가 편리합니다. Windows 데스크톱을 깔끔하게 유지하면서 작업을 방해하지 않는 방법을 정리했습니다."],
];

const titlePatches = [
  ["pages/guides-active-window.mjs", "どのウィンドウがアクティブかわからない | Studio Obara", "どのウィンドウがアクティブかわからない（Windows）| Studio Obara"],
  ["translations/zh-Hans/guides-active-window.mjs", "分不清哪个窗口是当前活动窗口 | Studio Obara", "分不清活动窗口？Windows 多窗口高亮指南 | Studio Obara"],
  ["translations/zh-Hant/guides-active-window.mjs", "分不清哪個視窗是使用中的視窗 | Studio Obara", "分不清使用中視窗？Windows 多視窗醒目指南 | Studio Obara"],
  ["translations/ko/guides-active-window.mjs", "어느 창이 활성 창인지 모르겠어요 | Studio Obara", "활성 창 구분이 어려울 때 | Windows 가이드 | Studio Obara"],
  ["translations/zh-Hans/guides-find-cursor.mjs", "屏幕太大，找不到鼠标指针 | Studio Obara", "大屏幕找不到鼠标指针 | Windows 指南 | Studio Obara"],
  ["translations/zh-Hant/guides-find-cursor.mjs", "螢幕太大，找不到滑鼠游標 | Studio Obara", "大螢幕找不到滑鼠游標 | Windows 指南 | Studio Obara"],
  ["translations/ko/guides-find-cursor.mjs", "큰 모니터라서 마우스 커서를 놓쳐요 | Studio Obara", "큰 모니터에서 커서 찾기 | Windows 가이드 | Studio Obara"],
  ["translations/zh-Hans/guides-desktop.mjs", "隐藏桌面图标与使用桌面图标 | Studio Obara", "Windows 桌面图标：隐藏与不最小化使用 | Studio Obara"],
  ["translations/zh-Hant/guides-hot-corner.mjs", "想把滑鼠移到螢幕四角就開啟應用程式 | Studio Obara", "Windows 觸發角：滑鼠移到螢幕四角開啟應用 | Studio Obara"],
  ["translations/zh-Hant/guides-screenshot.mjs", "想在截圖上加箭頭和文字 | Studio Obara", "截圖加箭頭與文字 | Windows 標註指南 | Studio Obara"],
];

let changed = 0;
let missed = 0;

function patchFile(rel, oldText, newText) {
  const full = rel.startsWith("pages/")
    ? path.join(I18N, rel)
    : path.join(I18N, rel);
  if (!fs.existsSync(full)) {
    console.warn("missing", full);
    missed++;
    return;
  }
  const text = fs.readFileSync(full, "utf8");
  if (!text.includes(oldText)) {
    console.warn("no match in", rel, oldText.slice(0, 40));
    missed++;
    return;
  }
  fs.writeFileSync(full, text.replace(oldText, newText));
  changed++;
}

for (const [rel, oldD, newD] of descPatches) patchFile(rel, oldD, newD);
for (const [rel, oldT, newT] of titlePatches) patchFile(rel, oldT, newT);

console.log("patched", changed, "missed", missed);