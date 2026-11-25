# Studio Obara GEO/AIO 設計書

作成方針確定  
Version 1.0 / 2026-11-12

調査対象は、このリポジトリ直下の静的HTMLと、同内容が公開されている https://studioobara.pages.dev/ である。デザインはいまの白基調のまま維持する。製品説明の全文は書き直さない。検索エンジンとAIが、用途・特徴・製品同士の関係を読み取れる箇所だけを足す。

このファイルは公開用ページではない。サイトマップに載せない。ディレクトリごと公開する場合は `/docs/` を検索対象から外す。

| 成果物 | この設計書での位置 |
| --- | --- |
| 現状分析書 | 第1章 |
| キーワード設計書 | 第2章 |
| ページ改善設計書 | 第3章 |
| 実装仕様書 | 第4章 |
| コンテンツ設計書 | 第5章 |
| 効果測定 | 第6章 |

## 結論

最初にやることは、新しい記事を量産することではない。

1. 既存9ページの `title` / `description` / canonical / OGP / 構造化データを、いま書いてある事実の範囲で整える。
2. トップに「用途から探す」を足し、製品ページ同士をリンクする。LazySwitch が名前だけ挙げている DeskHarbor、MemoPalette、Vireluno Capture を実リンクにする。
3. 用途が重なるところだけ、ガイドを5本作る。カーソル、アクティブウィンドウ、デスクトップアイコン、画面キャプチャ、ホットコーナー連携。
4. `llms.txt` は第1弾では作らない。ガイドが公開され、中身が公式ページの事実と一致してから、第3弾で要否を再判断する。
5. 価格、Pro の機能差、デスクトップアイコンを隠したまま DeskHarbor で操作できるか、はページに無いので書かない。書くなら実機確認のあと。

公開サイトの製品は8つある。README の「7製品」は古い。

| ファイル | 製品 | ページ上の役割 |
| --- | --- | --- |
| `memopalette.html` | MemoPalette | 1つのテキストファイルで使うクイックメモ |
| `cursorbeacon.html` | CursorBeacon | マウスカーソルの位置を示す |
| `vireluno.html` | Vireluno | 画面キャプチャ、注釈、OCR、PDF |
| `deskharbor.html` | DeskHarbor | 最小化せずデスクトップアイコンを操作 |
| `lazyswitch.html` | LazySwitch | 画面四隅のホットコーナー。3製品を起動 |
| `focusaura.html` | FocusAura | アクティブウィンドウの強調 |
| `nightveil.html` | NightVeil | スリープ防止、黒画面、離席モード |
| `iconblind.html` | IconBlind | デスクトップアイコンの表示/非表示 |

---

## 第1章：現状分析

### 1.1 公式サイトのHTML構造

ビルド工程はない。`index.html` を開く静的サイトで、Cloudflare Pages（`https://studioobara.pages.dev/`）へディレクトリを置いて公開している。共通テンプレートは無く、ヘッダーとフッターが各HTMLに重複している。

公開ページの型は次のとおり。

- `html lang="ja"`。文字コード UTF-8。viewport と `theme-color` はある。
- トップの見出し構成は、h1「日常を少し、便利で快適に。」、h2「Windowsアプリ一覧」「11言語に対応」「使う人の目線で、ひとつずつ。」、各製品は h3。
- 製品ページの見出し構成は、h1 が製品名、その直下が短いタグラインの h2、続いて「主な機能」の h2 と機能ごとの h3。MemoPalette は「大切にしていること」、NightVeil は「活用シーン」を追加済み。
- ナビゲーションは「アプリ」「Studio Obaraについて」「開発ノート（note）」のみ。用途、比較、FAQ、他製品へのリンクは無い。
- 製品ページから戻れるのは「アプリ一覧」とフッターの HOME だけ。製品から製品へのリンクは無い。
- 画像の alt は具体的で、この点は維持する。
- スクリーンショットは収録済み。README の「未収録」は古い。
- プライバシーポリシーは `privacy/{製品}/index.html`、英語、`lang="en"`。製品ページからはリンクされていない。NightVeil のポリシーは無い。`privacy/README.md` の MemoPalette の URL は `privacy/memopalette/` だが、実体は `privacy/memopal/`。

トップの h1 はブランド名でも製品名でもない。ブランド名はヘッダーの文字と `title` にしか無い。製品カードの本文は具体的なので、トップ全体が空という状態ではない。不足は、検索文そのものに対応する見出しと、製品を取り違えないための文章である。

### 1.2 メタ情報、サイトマップ、クローラー

あるもの。

- 各ページに `meta description`。製品ページの文面は機能に触れており、捨てる必要はない。
- `robots.txt` は全ユーザーエージェントを許可し、サイトマップを2つ宣言している。
- `sitemap.xml` と `sitemap.txt` に、トップと製品8ページ。`lastmod` は無い。プライバシーと、今後のガイドは未掲載。
- `_headers` はサイトマップの Content-Type だけ。
- Google の所有確認（`index.html` の meta と `googlea6495a6f04253f60.html`）と `BingSiteAuth.xml` がある。
- 構造化データ、canonical、OGP、Twitter Card、hreflang、`llms.txt` は無い。
- `title` は改行と字下げを含んだ書き方になっている。ブラウザは空白を畳むので表示上の実害は小さい。編集時に1行へ直す。

トップの description は「Studio Obara。M.Obaraが制作するソフトウェアを紹介しています。」で、何のソフトウェアかが文面に無い。

canonical が無いため、正規URLはサイトマップの絶対URLを採用する。

- トップ: `https://studioobara.pages.dev/`
- 製品: `https://studioobara.pages.dev/{name}.html`

独自ドメインへ移す場合は、canonical、サイトマップ、OGP、構造化データのホストを同時に変える。第1弾では変えない。

### 1.3 Google・Bingのインデックス状況

2026-11-12 時点の確認結果。

- 公開ページのトップは、リポジトリの `index.html` と一致している。製品8件、11言語の記載、同じリード文がある。
- `robots.txt` は公開サーバー上でも全許可で、サイトマップを指している。
- 同じ日の公開Web検索では、`studioobara.pages.dev` を引用する結果は返らなかった。
- 製品名では、Vector の Vireluno、FocusAura、DeskHarbor と、note の Studio M.Obara Architecture がヒットした。

これは Search Console の登録数そのものではない。所有確認ファイルはあるので、インデックスの確定は第6章のコンソール確認で行う。設計上の判断はこう置く。公式サイトが、用途の質問に対する引用元になっていない。Vector と note の方が、場面の文章を持っている。

### 1.4 AIクローラーへの対応

`User-agent: *` かつ `Allow: /` なので、Googlebot、Bingbot、OAI-SearchBot、GPTBot、ClaudeBot、PerplexityBot などは、このファイルだけでは拒否されていない。AI検索向けに追加で拒否してはいけない。拒否した時点で、Copilot や各社の検索クローラーから公式の説明が抜ける。

主要サービスは `llms.txt` を順位要因にしていない。ページ本文、見出し、内部リンク、構造化データが引用の材料になる。`llms.txt` は、ガイド公開後に「公式の地図」として置く価値があるかを見る。第1弾の必須作業にはしない。

### 1.5 製品情報の構造と不足

ページ単体の機能説明は、検索に耐える材料をすでに持っている。特に Vireluno はキャプチャ種類、注釈、Vireluno PNG、OCR、ローカル処理が本文にある。直すべきは欠落している関係の方である。

機械と人が取り違える境界は、次の4つ。

| 質問 | 正しい製品 | 取り違えやすい相手 | ページ上の現状 |
| --- | --- | --- | --- |
| マウスカーソルが見つからない | CursorBeacon | FocusAura | 互いのページに違いが無い |
| アクティブウィンドウがわからない | FocusAura | CursorBeacon | 同上 |
| デスクトップアイコンを隠したい | IconBlind。四隅から切るなら LazySwitch | DeskHarbor | 3ページが別々。使い分けが無い |
| 最小化せずアイコンを開きたい | DeskHarbor | IconBlind | DeskHarbor は「隠したまま使える」とは書いていない |

LazySwitch の本文は「DeskHarborのパレット、MemoPaletteのメモ画面、Vireluno Capture」と書いているが、リンクが無い。相手の製品ページも LazySwitch に触れていない。

ブランド表記が割れている。

- 公式サイト: Studio Obara
- フッター: M.Obara
- note と Vector の一部: Studio M.Obara Architecture
- Microsoft Store の発行者: M.Obara

同一人物のブランドだと、ページ内で1回は明示する。正規の表記は Studio Obara に寄せ、構造化データの別名で残りを結ぶ。

公式に無く、自社の Vector 掲載にはある文。採用するなら本文へ足す前に、いまの製品と一致するか確認する。

| 製品 | Vector 側にあり、公式に無い内容 | 扱い |
| --- | --- | --- |
| Vireluno | Editor と Capture の役割分担。操作説明、不具合報告、マニュアル。パスワードや個人情報を隠して共有 | 公式のキャプチャバー画像と一致する範囲で、ガイドに短く書いてよい。言語数は下記 |
| FocusAura | クリックし間違いや、別ウィンドウへの入力を減らす、という実用目的 | 作者確認後に1文だけ足せる。第1弾では足さない |
| DeskHarbor | アイコンを非表示にした人向け、グループ表示 | 公式未記載。実機で確認するまでガイドに書かない |
| Vireluno | 対応言語が9言語という説明 | 公式トップは全アプリ11言語。確定するまで構造化データの言語は `ja` のみ |

書かないもの: 価格、FocusAura の無料版と Pro の機能差の内訳、試用日数の無い製品への15日試用の転記、NightVeil の note 見出しにある「プライバシーフィルター」という語。公式ページの語は黒画面と離席モードである。

---

## 第2章：検索戦略

### 2.1 方針

狙うのは製品名の別名ではない。Windows 上の作業で困った人が、製品名を知らずに聞く文である。受け皿は製品ページか、製品が1対1で対応しないときだけガイドにする。

- 日本語を第1弾の対象にする。アプリのUIが複数言語でも、サイトを11言語には分けない。
- 英語ページは作らない。Search Console に英語の表示が継続して出てから、製品ごとの短い英語版を別判断する。
- 比較の主語は、まず Studio Obara の製品同士にする。標準機能や他社製品は「それで足りる場合」を書くために触れ、優劣表は作らない。
- 1キーワードにつき受け皿は1URL。製品ページとガイドで同じ文を競わせない。

### 2.2 製品別ターゲットキーワード

優先度Aは第1弾の title と、第2弾のガイド見出しに使う。優先度Bは本文とFAQに自然に含める。ページを増やさない。

| 製品 | 優先度A | 優先度B | 受け皿 |
| --- | --- | --- | --- |
| CursorBeacon | マウスカーソル 見失う、カーソル 見つからない、マウスポインタ 強調 | 複数モニター カーソル、マウスを振る カーソル | ガイド `find-cursor` が質問、製品ページが機能 |
| FocusAura | アクティブウィンドウ わかりにくい、操作中のウィンドウ 強調 | ウィンドウ 暗い 集中、ネオン 枠 ウィンドウ | ガイド `active-window` と製品ページ |
| IconBlind | デスクトップアイコン 表示 非表示、デスクトップアイコン 隠す | 壁紙だけ表示、Ctrl Alt B | ガイド `desktop` と製品ページ |
| DeskHarbor | ウィンドウ 最小化しない デスクトップ、デスクトップ パレット | 仮想デスクトップ アイコン、DeskSnap | ガイド `desktop` と製品ページ |
| LazySwitch | ホットコーナー Windows、画面の隅 マウス | タスクビュー マウス、四隅 ショートカット | ガイド `hot-corner` と製品ページ |
| Vireluno | 画面キャプチャ 注釈、スクリーンショット 矢印 再編集 | OCR ローカル、スクロールキャプチャ、Vireluno PNG | ガイド `screenshot` と製品ページ |
| MemoPalette | Windows メモ テキストファイル、すぐ書ける メモ | 見出し 折りたたみ、OneDrive メモ スマホ | 製品ページ。ガイドは作らない |
| NightVeil | Windows スリープ防止、離席 画面 黒 | 画面オフ 防止、仮想マシン ロック | 製品ページ。ガイドは作らない |

トップが受ける語は「Studio Obara」「Windows ユーティリティ」「M.Obara」。個別機能の語はトップの title に詰め込まない。

### 2.3 ユーザーの質問パターン

質問は5型に分かれる。型ごとに答えの置き場を固定する。

| 型 | 例 | 答えの置き場 |
| --- | --- | --- |
| 症状 | マウスカーソルを見失う | ガイド先頭の1段落 |
| 選択 | アイコンを隠すソフトと、開くソフトの違い | ガイドの使い分け |
| 機能の有無 | PNGの注釈をあとから直せるか | 製品FAQ |
| できないこと | スマホで既存メモの本文を編集できるか | 製品FAQ。誤推奨を止める |
| 組み合わせ | 四隅からメモやキャプチャを開けるか | 連携ガイドと LazySwitch の機能03 |

### 2.4 AI検索で狙う質問

次の72問を、公開後の引用テストの台本にする。新しいページの見出しをこのリストに合わせて増やさない。Aはガイド、Pは製品FAQ、Hはトップの用途リストが答える。

カーソル（CursorBeacon）

1. Windowsでマウスカーソルを見失ったときはどうする？（A）
2. 複数モニターでポインタが見つからない。（A）
3. マウスを振ってカーソル位置を表示するアプリは？（A）
4. Ctrlキーでポインタを表示する設定と、振る方式は何が違う？（A）
5. カーソルは見えているが、どのウィンドウを操作しているかわからない。同じアプリ？（A）
6. CursorBeacon は何をするソフト？（P）
7. ショートカットキーでもカーソルを呼び出せる？（P）
8. エフェクトの種類や色は変えられる？（P）
9. Windows起動時に常駐できる？（P）
10. Store版の試用は何日？（P。ページ記載は15日）

アクティブウィンドウ（FocusAura）

11. Windowsでアクティブウィンドウを見やすくする方法は？（A）
12. いくつも開いたウィンドウの、いま操作しているものを判別したい。（A）
13. 作業中以外の画面を暗くできる？（P）
14. オーラと枠線は選べる？（P）
15. 複数モニターでも使える？（P）
16. FocusAura はカーソルを見つけてくれる？（A。見つけない）
17. 無料版とPro版がある？（P。違いはStoreを案内し、内訳は書かない）
18. タスクトレイからオフにできる？（P）

デスクトップ（IconBlind / DeskHarbor / LazySwitch）

19. Windowsのデスクトップアイコンを便利に扱うには？（A）
20. デスクトップアイコンを一時的に隠したい。（A）
21. 隠した状態はアプリを終了しても残る？（P。IconBlind は残る）
22. アイコンの上に幕を被せる方式？（P。IconBlind はWindows標準の表示設定）
23. ダブルクリックやショートカットで切り替えられる？（P）
24. IconBlind の初期ショートカットは？（P。Ctrl + Alt + B）
25. ウィンドウを最小化せずにデスクトップのファイルを開きたい。（A）
26. 専用フォルダへアイコンを登録する必要はある？（P。DeskHarbor は不要）
27. 仮想デスクトップでもデスクトップのファイルに届く？（P）
28. サブモニターにパレットを置ける？（P）
29. アイコンの配置を保存できる？（P。DeskSnap）
30. アイコンを隠したまま DeskHarbor で開ける？（書かない。未確認）
31. デスクトップアイコンの表示切替を画面の隅から実行できる？（A）
32. IconBlind と DeskHarbor は両方要る？（A。目的が違う）

キャプチャと注釈（Vireluno）

33. Windowsの画面キャプチャ・画像注釈ソフトの選び方は？（A）
34. 切り取りツールで足りるのはどんなとき？（A）
35. 矢印や番号をあとから修正できるスクリーンショットは？（A）
36. Vireluno PNG は普通のPNGとして開ける？（P）
37. OCRは画像を外部へ送る？（P。送らない）
38. アカウント登録は必要？（P。不要）
39. スクロールキャプチャはできる？（P）
40. 範囲、ウィンドウ、全画面、自由形はできる？（P）
41. モザイクや黒塗りはできる？（P）
42. PDFを取り込める？（P）
43. QRコードやバーコードは読める？（P）
44. 保存形式は？（P。PNG、JPEG、WebP、AVIF、PDF）
45. Capture だけ、Editor だけでも使える？（A。Vectorと公式のバー画像の範囲で）

メモ（MemoPalette）

46. 思いついたらすぐ書けるWindowsのメモは？（H、P）
47. メモはどの形式で保存される？（P。1つのプレーンテキスト）
48. 専用クラウドは必須？（P。不要）
49. 見出しで折りたためる？（P）
50. スマートフォンから既存の本文を直接編集できる？（P。できない）
51. スマホから写真を送るとどこへ保存される？（P。OneDrive上の別ファイル。メモにはパス）
52. Obsidian や OneNote の代わり？（P。入り口であり、置き換えではない）
53. ショートカットやEsc、フォーカスを外して閉じる、はできる？（P）

スリープと離席（NightVeil）

54. Windowsで必要なときだけスリープを止めたい。（H、P）
55. 資料を読んでいるあいだにスリープしたくない。（P）
56. 仮想マシンやリモートデスクトップのロックを抑えたい。（P。ページの活用シーン）
57. アプリを終了せず画面だけ黒くできる？（P）
58. 黒くするモニターを選べる？（P）
59. 離席モードはある？（P）
60. Microsoft Store で配布している？（P。していない。BOOTH と Vector）

連携（LazySwitch）

61. 画面の四隅でWindowsの操作を呼び出したい。（A）
62. ホットコーナーからメモを開ける？（A）
63. ホットコーナーからデスクトップのパレットを開ける？（A）
64. ホットコーナーから画面キャプチャを開ける？（A。Vireluno Capture。要インストール）
65. 連携アプリは同梱されている？（P。別途インストール）
66. 使わない角は無効にできる？（P）
67. 角ごとの感度や待ち時間は変えられる？（P）
68. Ctrlを押しているときだけ反応させられる？（P）
69. タスクビューやデスクトップの表示も角に置ける？（P）

ブランドと選択

70. Studio Obara は誰が作っている？（H。長岡市の個人開発者 M.Obara）
71. Studio Obara と Studio M.Obara Architecture は別会社？（H。同一ブランドの表記ゆれとして処理）
72. カーソル、ウィンドウ、デスクトップ、キャプチャは別々のアプリ？（H）

### 2.5 競合製品との比較対象

比較記事の相手は、検索で並びやすい次の存在に限る。機能表は作らない。公開日の一般的な役割だけ書き、「最新の機能は各製品の説明で確認する」と添える。

| 場面 | すでに入っている、またはよく比較されるもの | 公式サイト側の書き方 |
| --- | --- | --- |
| カーソル | Windowsの「Ctrlキーを押したときにポインタの位置を表示」。PowerToys のマウスを見つける機能 | キーを押す方式がある、と認める。CursorBeacon は振る動作とショートカットでエフェクトを出す、と書く |
| アクティブウィンドウ | タイトルバーの色という標準の手がかり | 標準は枠の色が手がかり。FocusAura は光、枠、それ以外を暗くする表示を足す、と書く |
| アイコンを隠す | デスクトップ右クリックの表示切替、Win+D | IconBlind はその表示設定を、トレイ・ダブルクリック・キーから繰り返す、と書く |
| アイコンを開く | 最小化、Win+D、Fences のような整理ソフト | DeskHarbor は登録式のランチャーではなく、実際のデスクトップをパレットに出す、と書く。Fences の現行機能は断定しない |
| キャプチャ | Windowsの切り取りツール、ShareX | 切り取りツールで足りる場合を先に書く。再編集できる注釈、スクロール、PDF、ローカルOCRをまとめて行う場合に Vireluno、と書く。切り取りツールにOCRが無い、とは書かない |
| メモ | 付箋、メモ帳、OneNote | MemoPalette は情報の保管庫ではなく、1ファイルへすぐ書く入り口、と書く |
| スリープ | 電源設定、PowerToys Awake | 設定を恒久変更せず、必要なあいだトレイから切り替える、と書く。Awake の現行仕様は断定しない |
| ホットコーナー | macOS のホットコーナーに慣れた人 | Windows向けに四隅へ動作を割り当てる、と書く |

---

## 第3章：サイト構造設計

### 3.1 情報の分け方

```
トップ
├─ 用途から探す（新規ハブ）
│   ├─ マウスカーソルを見失わない        → CursorBeacon
│   ├─ アクティブウィンドウを見やすくする → FocusAura
│   ├─ デスクトップアイコンを扱う        → IconBlind / DeskHarbor / LazySwitch
│   ├─ 画面キャプチャと注釈              → Vireluno
│   └─ 四隅からアプリを呼び出す          → LazySwitch と3製品
├─ 製品8ページ（既存。FAQと関連リンクを足す）
└─ プライバシー（既存。製品フッターからリンク。本文は変えない）
```

MemoPalette と NightVeil の深掘り記事は作らない。ハブから製品ページへ直接つなぐ。症状と製品が1対1で、既存ページに活用シーンがあるため。

### 3.2 トップページの改善

見た目の英雄画像、カード、11言語、About はそのまま。変えるのは次だけ。

- `title` と `description` を第4章の文へ差し替える。
- アプリ一覧の直後、11言語の前に「用途から探す」を置く。既存の `section-heading` とテキストリンクを使い、新しいカードデザインは作らない。
- 同じブロックの先頭に、ブランドを1文で定義する。「Studio Obara（Studio M.Obara Architecture）は、M.Obara が作る Windows 10/11 向けユーティリティのブランドです。」
- 構造化データで8製品の ItemList を出す。
- ナビゲーションに「用途から探す」を1本足す。ヘッダーは全ページ共通なので、既存9ページと新規ガイドのすべてに同じリンクを入れる。

用途リストの項目は、第5章のハブ原稿と同一にする。トップとハブで文言を分岐させない。

### 3.3 既存8製品ページの改善

各ページの機能リスト、スクリーンショット、Store / BOOTH のURLは維持する。足す場所は2つ。機能セクションのあと、末尾の「使ってみる」の前。

1. 「よくある質問」。既存の `features-section` と `feature-list` を流用する。質問は h3、答えは p。中身は第5章。
2. 「関連するアプリ」。テキストリンクを2〜4本。デザイン用の新コンポーネントは作らない。

関連リンクは次で固定する。

| ページ | リンク先 | アンカーの意味 |
| --- | --- | --- |
| CursorBeacon | FocusAura、ガイド find-cursor | ウィンドウの話はこちら。カーソルの選び方 |
| FocusAura | CursorBeacon、ガイド active-window | カーソルの話はこちら |
| IconBlind | DeskHarbor、LazySwitch、ガイド desktop | 開く、四隅から切り替える |
| DeskHarbor | IconBlind、LazySwitch、ガイド desktop | 隠す、四隅から開く |
| LazySwitch | DeskHarbor、MemoPalette、Vireluno、ガイド hot-corner | 本文の3製品を実リンクに |
| Vireluno | LazySwitch、ガイド screenshot | Capture を四隅から |
| MemoPalette | LazySwitch | 四隅からメモを開く |
| NightVeil | なし（関連が無い）。ハブからは製品へ直接 | 無理に他製品へ繋がない |

LazySwitch の機能03の製品名3つも、同じ相対URLへのリンクにする。説明文の書き換えは、リンク化だけに留める。

各製品フッターに、その製品のプライバシーへのリンクを1本足す。NightVeil はポリシーが無いので足さない。

### 3.4 新規ページ

すべて静的HTML。CSSは `styles.css` を読み、製品ページと同じヘッダー、フッター、`detail-hero` に相当する先頭、`features-section` を使う。新しいビジュアルは作らない。

| URL | 役割 | 第1のリンク先 |
| --- | --- | --- |
| `/guides/` | 用途ハブ | 8製品と下の5ガイド |
| `/guides/find-cursor.html` | カーソルとウィンドウの取り違えを解く | `cursorbeacon.html` |
| `/guides/active-window.html` | アクティブウィンドウ | `focusaura.html` |
| `/guides/desktop.html` | 隠す、開く、四隅の使い分け | 3製品 |
| `/guides/screenshot.html` | 切り取りで足りる場合と Vireluno | `vireluno.html` |
| `/guides/hot-corner.html` | LazySwitch と連携3製品 | `lazyswitch.html` ほか |

ガイドの h1 は質問に近い文、最初の段落で結論を言う。機能の再説明は製品ページへ渡し、ガイド側は選び方だけを書く。

### 3.5 内部リンクのルール

- 製品名が出たら、その製品の公式ページへリンクする。Store への直リンクは、その製品の「使ってみる」に残す。ガイドの本文では Store を主リンクにしない。
- ガイドからガイドへは、取り違えの1本だけ繋ぐ。カーソルガイドとウィンドウガイド、デスクトップガイドとホットコーナーガイド。
- すべてのガイドと製品からトップのアプリ一覧へ戻れるようにする。既存の戻るリンクを踏襲する。
- 外部の note、Store、Vector、BOOTH はいまどおり `rel="noopener noreferrer" target="_blank"`。
- フッターの発行者リンク（Store の M.Obara、Vector の作者、BOOTH）は全ページで維持する。

---

## 第4章：技術仕様

実装は3段に分ける。第1弾が終わってから第2弾のHTMLを公開する。メタデータだけ先に出し、受け皿のガイドが無い、という期間を作らないために、第1弾のトップ用途リストは第2弾と同時に表示する。第1弾のファイル編集自体は先行してよい。

### 4.1 対象ファイル

第1弾。既存ページの head、FAQ、関連リンク、フッターのプライバシー、サイトマップ。

- `index.html`
- `memopalette.html`
- `cursorbeacon.html`
- `vireluno.html`
- `deskharbor.html`
- `lazyswitch.html`
- `focusaura.html`
- `nightveil.html`
- `iconblind.html`
- `sitemap.xml`
- `sitemap.txt`（xml と同一URLに保つ。新規URLも両方）
- `privacy/README.md` の MemoPalette URL を `/privacy/memopal/` へ修正

第2弾。新規と、トップ・ナビゲーションの用途リンク。

- `guides/index.html`
- `guides/find-cursor.html`
- `guides/active-window.html`
- `guides/desktop.html`
- `guides/screenshot.html`
- `guides/hot-corner.html`
- 既存ページのヘッダーに「用途から探す」
- トップの用途セクション

第3弾。公開後の確認が取れてから。

- `llms.txt` を作るかどうか
- Vector にあって公式に無い文の採用
- DeskHarbor とアイコン非表示の関係
- 11言語であることの製品別確認と、構造化データへの反映
- NightVeil のプライバシーポリシー新設（文面が用意できたとき）
- 英語ページ

今回やらないこと: CSSの再設計、機能説明の全文差し替え、テンプレートエンジンの導入、独自ドメイン、価格の追記、`robots.txt` でAIクローラーを拒否すること。

### 4.2 title と description

`title` は1行。製品名、課題、Studio Obara の順。description は、ページに既にある事実だけを120字前後へ整える。

| ページ | title | description |
| --- | --- | --- |
| トップ | Studio Obara \| Windowsの作業を少し便利にするアプリ | マウスカーソル、アクティブウィンドウ、デスクトップ、画面キャプチャ、メモ、スリープ。Windows 10/11 向けの小さなユーティリティを、個人開発者 M.Obara が作っています。 |
| MemoPalette | MemoPalette \| すぐ書けるWindowsメモ \| Studio Obara | 1つのテキストファイルを見出しで複数メモのように使うWindows用メモ。登録不要で、PC内に保存します。OneDrive連携で、スマートフォンからメモや写真を送れます。 |
| CursorBeacon | CursorBeacon \| マウスカーソルを見失わない \| Studio Obara | マウスを振るとカーソルの位置をエフェクトで示すWindowsアプリ。広い画面や複数モニターでポインタを探す時間を減らします。ショートカットでも呼び出せます。 |
| Vireluno | Vireluno \| 画面キャプチャと注釈 \| Studio Obara | 画面キャプチャ、矢印や連番の注釈、画像編集、OCRをPC内で処理します。アカウントは不要です。Vireluno PNGなら、通常のPNGのまま注釈を再編集できます。 |
| DeskHarbor | DeskHarbor \| 最小化せずデスクトップを開く \| Studio Obara | 作業中のウィンドウを最小化せず、実際のデスクトップアイコンをパレットで操作するWindowsアプリ。仮想デスクトップと複数モニターに対応します。 |
| LazySwitch | LazySwitch \| 画面の隅が、ショートカットになる。 \| Studio Obara | マウスを画面の四隅へ移すと、タスクビュー、デスクトップの表示、アイコンの表示切替、DeskHarbor、MemoPalette、Vireluno Capture を呼び出せます。 |
| FocusAura | FocusAura \| アクティブウィンドウを強調 \| Studio Obara | 操作中のウィンドウをオーラや枠線で強調し、ほかの領域を暗くできるWindowsアプリ。いくつも開いたウィンドウから、いまの画面を見つけやすくします。 |
| NightVeil | NightVeil \| スリープ防止と黒画面 \| Studio Obara | スリープ防止、アクティブ補助、黒画面、離席モードをタスクトレイから切り替えるWindowsアプリ。対象のモニターを選べます。 |
| IconBlind | IconBlind \| デスクトップアイコンの表示切替 \| Studio Obara | デスクトップアイコンの表示と非表示を、トレイ、ダブルクリック、ショートカットで切り替える常駐アプリ。Windows標準の表示設定を使うため、終了後も状態が残ります。 |
| ガイド各種 | 第5章の h1 \| Studio Obara | 各原稿の最初の段落を、120字以内に縮めたもの |

### 4.3 canonical、サイトマップ、robots.txt

各ページの head に、サイトマップと同じ絶対URLの canonical を1つ。

```html
<link rel="canonical" href="https://studioobara.pages.dev/cursorbeacon.html"/>
```

トップだけ `https://studioobara.pages.dev/`。ガイドは `https://studioobara.pages.dev/guides/find-cursor.html` の形。末尾スラッシュと `.html` を混在させない。ハブのみディレクトリ `/guides/` とし、ファイルは `guides/index.html`。canonical は `https://studioobara.pages.dev/guides/`。

`robots.txt` は現状を維持する。AIクローラー個別の Disallow は追加しない。Sitemap 行は xml を先に残す。txt は重複だが、既に公開済みなので第1弾では消さない。中身は xml と揃える。

`sitemap.xml` に足すURL。

- 既存9URL（トップと製品8）
- `/guides/` とガイド5本（第2弾と同時）
- プライバシー7URL。`/privacy/memopal/` を使い、`/privacy/memopalette/` は入れない
- NightVeil のプライバシーは、ページができるまで入れない
- `/docs/` は入れない

`lastmod` は、そのURLを実際に変更した日付だけ入れる。全URLを同じ日で埋めない。

### 4.4 構造化データ

JSON-LD を各ページの head に1ブロック。存在しない評価、価格、レビューは出さない。`applicationCategory` は `UtilitiesApplication`。`operatingSystem` は `Windows 10, Windows 11`。

トップは Organization と ItemList。

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://studioobara.pages.dev/#org",
      "name": "Studio Obara",
      "alternateName": ["Studio M.Obara Architecture", "M.Obara"],
      "url": "https://studioobara.pages.dev/",
      "email": "studiomobara@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "長岡市",
        "addressRegion": "新潟県",
        "addressCountry": "JP"
      },
      "sameAs": [
        "https://note.com/makobara/",
        "https://apps.microsoft.com/search/publisher?name=M.Obara",
        "https://www.vector.co.jp/vpack/browse/person/an037452.html",
        "https://makobara.booth.pm/"
      ]
    },
    {
      "@type": "ItemList",
      "name": "Studio Obara の Windows アプリ",
      "itemListElement": []
    }
  ]
}
```

`itemListElement` は公開順ではなく、トップのカード順（MemoPalette から IconBlind）で8件。各要素は `ListItem` の `position`、`name`、`url`。

製品ページは SoftwareApplication と BreadcrumbList。CursorBeacon の例を型にし、名前、説明、画像、インストールURLだけ差し替える。

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "CursorBeacon",
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Windows 10, Windows 11",
  "inLanguage": "ja",
  "description": "マウスを振るとカーソルの位置をエフェクトで示すWindowsアプリ。",
  "url": "https://studioobara.pages.dev/cursorbeacon.html",
  "image": "https://studioobara.pages.dev/assets/icons/cursorbeacon.png",
  "author": { "@id": "https://studioobara.pages.dev/#org" },
  "publisher": { "@id": "https://studioobara.pages.dev/#org" },
  "installUrl": "https://apps.microsoft.com/detail/9N5T2R5CVWB5",
  "featureList": [
    "マウスを振るとカーソル位置にエフェクトを表示",
    "パルス、光の飛散などの表示",
    "色、強さ、シェイク感度の調整",
    "ショートカットキーでの呼び出し",
    "常時追従とWindows起動時の自動実行"
  ]
}
```

インストールURL。

| 製品 | installUrl |
| --- | --- |
| MemoPalette | https://apps.microsoft.com/detail/9N5J7JK56NBV |
| CursorBeacon | https://apps.microsoft.com/detail/9N5T2R5CVWB5 |
| Vireluno | https://apps.microsoft.com/detail/9PM26F4ZD4M9 |
| DeskHarbor | https://apps.microsoft.com/detail/9N962RJW7KPM |
| LazySwitch | https://apps.microsoft.com/detail/9NRPVTK2PM9T |
| FocusAura | https://apps.microsoft.com/detail/9NDJP29TJ205 |
| IconBlind | https://apps.microsoft.com/detail/9PNQRCRPCW0M |
| NightVeil | https://makobara.booth.pm/items/8446382 |

NightVeil だけ Store の `installUrl` にしない。`offers` と `price` は全製品で出さない。試用15日は、CursorBeacon、Vireluno、DeskHarbor の本文に既にあるので、そこへ残す。構造化データの価格にはしない。

FAQを置いたページは、同じ `@graph` に FAQPage を足す。質問と答えは、画面上の h3 と p と一字一句そろえる。ガイドは WebPage、BreadcrumbList、必要なら FAQPage。Article の著者は Organization を `@id` で参照する。

言語は確認が終わるまで `inLanguage: "ja"` のみ。11言語を `availableLanguage` に並べない。

### 4.5 OGP

全ページに次を入れる。画像は新規に作らない。

```html
<meta property="og:site_name" content="Studio Obara"/>
<meta property="og:locale" content="ja_JP"/>
<meta property="og:type" content="website"/>
<meta property="og:title" content="（title と同じ）"/>
<meta property="og:description" content="（description と同じ）"/>
<meta property="og:url" content="（canonical と同じ）"/>
<meta property="og:image" content="https://studioobara.pages.dev/assets/icons/cursorbeacon.png"/>
<meta name="twitter:card" content="summary"/>
```

`og:image` は各製品の `assets/icons/{name}.png`。トップとガイドは `assets/brand/compass-complete.png`。1200×630 の専用画像は第1弾では作らない。横長画像が無いので、カードは `summary` にする。`summary_large_image` は専用画像ができてから。

### 4.6 AIクローラーと llms.txt

第1弾、第2弾の `robots.txt` は全許可のまま。

`llms.txt` を第3弾で作る条件は、次をすべて満たすときだけ。

- ガイド5本が公開され、製品ページのFAQと矛盾していない
- Search Console で `/guides/` がインデックスされている
- 第6章のテストで、公式URLが一度も引用されない状態が続いている

作る場合の中身は、トップ、ハブ、ガイド5本、製品8本の絶対URLと、各1行の説明だけ。機能の転載や、未確認の比較は書かない。`_headers` に `Content-Type: text/plain; charset=utf-8` を足す。条件を満たさなければ作らない。サイトの理解はHTML側で完結させる。

### 4.7 表示とマークアップの制約

- ヘッダーの見た目は維持し、リンクを1本足すだけにする。
- FAQは `features-section` / `feature-list` / h3 / p。`details` で答えを隠さない。隠すと本文抽出が不安定になる。
- ガイドに新しいクラスを足す必要が出た場合だけ、`styles.css` の末尾へ最小限の余白を追加する。色と角丸は既存の変数に合わせる。
- 製品ページの h1（製品名）とタグライン h2 は変えない。CSSが `.detail-left h1` と `.detail-left h2` に依存している。
- 画像の alt は変えない。
- 共通部分は9ファイル以上に重複している。ヘッダーを変える作業は、存在する全HTMLを同じ差分にする。片側だけ直して終わらない。

---

## 第5章：コンテンツ制作

文体は既存ページに合わせる。です・ます。製品名を主語にする。最初の段落で結論を書く。ページに無い機能は書かない。

### 5.1 日本語と英語

第1弾と第2弾は日本語のみ。`lang="ja"`。英語のプライバシーページはそのまま残し、製品フッターからリンクする。英語の製品ページ、hreflang、11言語のサイト複製は作らない。

アプリUIの11言語は、トップの既存セクションを維持する。構造化データへは、製品ごとに11言語だと確認できるまで写さない。Vector の Vireluno は9言語と読めるため、ここは未確定として扱う。

### 5.2 トップに足す「用途から探す」

見出し: 用途から探す

導入: Studio Obara（Studio M.Obara Architecture）は、M.Obara が作る Windows 10/11 向けユーティリティのブランドです。目的ごとに、次のページから選べます。

- マウスカーソルを見失う → 「マウスカーソルを見失わない方法」
- いま操作しているウィンドウがわからない → 「アクティブウィンドウを見やすくする方法」
- デスクトップのアイコンを隠したい、または最小化せずに開きたい → 「デスクトップアイコンの扱い方」
- 画面を撮って、伝わる画像にしたい → 「画面キャプチャと注釈の選び方」
- 画面の四隅から、メモやキャプチャやデスクトップを呼び出したい → 「ホットコーナーでアプリを呼び出す」
- 思いついたらすぐメモしたい → MemoPalette
- 必要なあいだだけスリープや画面を止めたい → NightVeil

### 5.3 新規記事の原稿

#### ハブ `guides/index.html`

h1: 用途から探す

Studio Obara のアプリは、一つの多機能ソフトではありません。困っていることに対して、担当するアプリが分かれています。カーソルの位置を示すのは CursorBeacon、操作中のウィンドウを示すのは FocusAura です。この二つは代わりになりません。

デスクトップも分かれています。アイコンを隠すのは IconBlind、ウィンドウを最小化せずに実際のデスクトップを開くのは DeskHarbor、画面の四隅へその操作を置くのは LazySwitch です。

- マウスカーソルを見失わない方法
- アクティブウィンドウを見やすくする方法
- デスクトップアイコンの扱い方
- 画面キャプチャと注釈の選び方
- ホットコーナーでアプリを呼び出す
- すぐメモを書く場合は MemoPalette
- スリープ防止や黒画面が必要な場合は NightVeil

#### `guides/find-cursor.html`

h1: Windowsでマウスカーソルを見失わない方法

広い画面や複数のモニターで、マウスカーソルそのものが見えなくなったときは、カーソルの位置を示す必要があります。操作中のウィンドウを光らせても、ポインタは見つかりません。カーソルを示すアプリが CursorBeacon、ウィンドウを示すアプリが FocusAura です。

Windows には、Ctrl キーを押したときにポインタの位置を円で示す設定があります。PowerToys にも、マウスを見つける機能があります。どちらも、キー操作をきっかけに位置を知らせる方式です。CursorBeacon は、マウスを左右や上下に素早く振ったときに、カーソルの位置へエフェクトを出します。ショートカットキーで呼び出すこともできます。

CursorBeacon でできることは、エフェクトの種類（パルス、光の飛散、シンプルサークルなど）、色、強さ、シェイクの検出感度、常時追従、Windows 起動時の自動実行です。Store版は初回起動から15日間、全機能を試用できます。

次の場合は CursorBeacon ではありません。カーソルは見えていて、どのウィンドウが操作対象かわからないときは、FocusAura の説明を見てください。

FAQ

- マウスを振ると何が起きますか。カーソルの位置に、選んだエフェクトが表示されます。
- キーだけで呼び出せますか。設定したショートカットキーでも呼び出せます。
- ウィンドウの強調もしますか。しません。ウィンドウは FocusAura です。
- 試用はありますか。Store版は初回起動から15日間、全機能を試用できます。

#### `guides/active-window.html`

h1: Windowsでアクティブウィンドウを見やすくする方法

いくつもウィンドウを開いているときに、いま操作している窓を判別したい場合は、ウィンドウ側を強調します。マウスカーソルを探す機能では、この問題は解けません。担当は FocusAura です。カーソル担当の CursorBeacon とは別のアプリです。

Windows 標準では、タイトルバーなど既存の表示が、どの窓が手前かの手がかりです。FocusAura はそこに、オーラまたはネオンリングを足します。作業中以外を暗くする集中モードもあり、光と暗転はそれぞれ調整できます。複数のモニターでも、視線を向ける窓がわかりやすくなります。トレイから表示のオンとオフを切り替えられ、Windows 起動時の自動実行にも対応します。無料版と、機能を拡張した Pro 版があります。どの機能が Pro かは、Microsoft Store の説明を確認してください。

FAQ

- カーソルの位置もわかりますか。わかりません。カーソルは CursorBeacon です。
- 背景を暗くできますか。作業中のウィンドウ以外を暗くする集中モードがあります。
- 表示は一種類ですか。オーラと、輪郭を強調するネオンリングを選べます。
- オフにできますか。タスクトレイから切り替えられます。

#### `guides/desktop.html`

h1: Windowsのデスクトップアイコンの扱い方

デスクトップアイコンで起きやすい用事は、三つに分かれます。隠したい、最小化せずに開きたい、その操作を画面の隅へ置きたい、です。担当するアプリが違います。

隠したいときは IconBlind です。トレイの左クリック、アイコンの無い場所のダブルクリック、ショートカットキーで、表示と非表示を切り替えます。初期のショートカットは Ctrl + Alt + B です。アイコンの上へ覆いを描くのではなく、Windows 標準の「デスクトップアイコンを表示する」設定を切り替えます。そのため IconBlind を終了しても、出したまま、隠したままが続きます。実行ファイルはおよそ150KBです。ファイルやフォルダの中身は読みません。

開きたいときは DeskHarbor です。専用フォルダの作成や、アイコンの登録は不要です。実際のデスクトップにあるファイルやショートカットをパレットに表示し、追加や削除にも追随します。ウィンドウを最小化したままではなく、開いたまま、起動、コピー、名前の変更、ドラッグ＆ドロップができます。仮想デスクトップを切り替えても、デスクトップに置いたファイルへアクセスできます。モニターごとに、パレットの位置とサイズを記憶します。配置の保存と復元は付属の DeskSnap、タスクバーにピン留めしたアプリの起動は PinnedApps です。Store版は初回起動から15日間、全機能を試用できます。

アイコンを非表示にした状態のまま、DeskHarbor のパレットからファイルを開けるかどうかは、公式ページに書いてありません。確認できるまで、その組み合わせは案内しません。

画面の隅へ「表示と非表示の切り替え」や「DeskHarbor を開く」を置きたいときは、LazySwitch を併用します。LazySwitch が IconBlind の代わりになる、という意味ではありません。IconBlind は表示切替専用、LazySwitch は四隅への割り当てです。

FAQ

- アイコンを隠すとファイルは消えますか。消えません。IconBlind は表示設定の切り替えです。
- アプリを終了するとアイコンは戻りますか。IconBlind では戻りません。終了時点の表示のままです。
- DeskHarbor はランチャーに登録するソフトですか。違います。実際のデスクトップを表示します。
- 三つとも必要ですか。用事が一つなら一つで足ります。隅から呼びたいときだけ LazySwitch を足します。

#### `guides/screenshot.html`

h1: Windowsの画面キャプチャと注釈の選び方

画面を一度切り取り、そのまま貼れればよいときは、Windows の切り取りツールで足ります。矢印や番号をあとから直し、文字の読み取りやPDFの取り込みまで一つのツールで行いたいときは、Vireluno を使います。

Vireluno は、範囲、ウィンドウ、全画面、自由形、スクロールのキャプチャができます。遅延撮影や、マウスカーソルを含めた撮影もできます。注釈は矢印、文字、図形、吹き出し、連番、ハイライト、フリーハンド、部分拡大です。トリミング、リサイズ、回転、透明化、モザイク、黒塗りもできます。

Vireluno PNG は通常のPNGなので、ほかのアプリで表示や共有ができます。Vireluno で開き直すと、保存した注釈を再編集できます。OCR、QRコード、主なバーコードの読み取りはPC内で行い、画像や読み取った文字を外部サーバーへ送りません。アカウント登録やログインは不要です。保存は PNG、JPEG に加え、WebP、AVIF、PDF などです。PDFはページを選んで取り込め、パスワードで保護されたPDFも開けます。Store版は初回起動から15日間、全機能を試用できます。

撮影用の Vireluno Capture は、LazySwitch のホットコーナーから呼び出せます。Capture は Vireluno に含まれ、LazySwitch には同梱されていません。

切り取りツールに文字のコピー機能が無い、とは書きません。Windows 11 の切り取りツール側も更新されるためです。このページが言う違いは、注釈をオブジェクトとして残し、スクロールキャプチャ、画像の加工、PDFの取り込みを、登録なしのローカル処理でまとめて扱う点です。

FAQ

- 注釈を焼き込んだら、もう直せませんか。Vireluno PNG で保存すれば、開き直して注釈を再編集できます。通常のPNGとしても表示できます。
- OCRはオンラインですか。PC内で処理し、外部サーバーへは送りません。
- キャプチャだけ使えますか。キャプチャ用の表示と、注釈や編集は同じ Vireluno の中で扱えます。ホットコーナーから開くのは Vireluno Capture です。
- アカウントは必要ですか。必要ありません。

#### `guides/hot-corner.html`

h1: 画面の四隅から、メモやデスクトップやキャプチャを呼び出す

マウスを画面の四隅へ移すだけで操作を実行したいときは、LazySwitch を使います。四隅には別々の動作を置けます。使わない角は無効にできます。

置ける動作は、タスクビューの表示、デスクトップの表示、デスクトップアイコンの表示と非表示、そして Studio Obara の対応アプリです。対応アプリは、DeskHarbor のパレット、MemoPalette のメモ画面、Vireluno Capture です。この三つは LazySwitch に同梱されていません。呼び出すには、それぞれのアプリを別途インストールします。

反応する範囲と待ち時間は角ごとに調整できます。Ctrl キーを押しているときだけ反応させることもできます。

割り当て例です。左上をタスクビュー、右上を DeskHarbor、左下を MemoPalette、右下を Vireluno Capture。これは一例で、四隅すべてを使う必要はありません。

アイコンの表示を切り替える専用の常駐アプリが欲しいときは IconBlind、パレットの中でのファイル操作は DeskHarbor、撮ったあとの注釈は Vireluno、メモの編集は MemoPalette が担当です。LazySwitch は、それらの呼び出し口です。

FAQ

- インストールは LazySwitch だけで足りますか。連携先を使うなら、DeskHarbor、MemoPalette、Vireluno も別々にインストールします。
- 角に触れるとすぐ反応して困ります。その角を無効にするか、範囲と待ち時間を変えるか、Ctrl キーを押しているときだけ反応させます。
- デスクトップを表示する操作と、DeskHarbor は同じですか。違います。前者は Windows のデスクトップ表示、後者はウィンドウを最小化せずにパレットでアイコンを扱う機能です。
- メモやキャプチャの中身も LazySwitch が持ちますか。持ちません。起動するだけです。

### 5.4 製品ページに足すFAQ

既存の機能説明は残す。下の問答を、各製品の機能一覧のあとに置く。

MemoPalette

- メモはどこに保存されますか。PC内の1つのプレーンテキストファイルです。見出しで区切り、複数メモのように扱います。専用のクラウドサービスは使いません。
- アカウントは必要ですか。必要ありません。インストール後すぐに使えます。
- スマートフォンから何ができますか。OneDrive連携で、メモの確認、新しいメモの送信、写真やスクリーンショットの送信ができます。写真は別ファイルになり、メモには保存先のパスが追記されます。
- スマートフォンで、いまの本文を直接編集できますか。できません。
- 他のノートアプリの代わりですか。代わりではありません。思いついたことを受け、必要なら Obsidian、OneNote、Notion などへ振り分ける入り口です。

CursorBeacon

- どうやってカーソルを見つけますか。マウスを素早く振ると、カーソルの位置にエフェクトが出ます。ショートカットキーでも呼び出せます。
- 何を調整できますか。エフェクトの種類、色、強さ、シェイクの検出感度です。常時追従と、Windows起動時の自動実行も設定できます。
- ウィンドウも強調しますか。しません。操作中のウィンドウは FocusAura です。
- 試用はありますか。Store版は初回起動から15日間、全機能を試用できます。

Vireluno

- どんな取り込みができますか。範囲、ウィンドウ、全画面、自由形、スクロールキャプチャです。遅延撮影や、マウスカーソルを含めた撮影もできます。
- 保存した注釈は直せますか。Vireluno PNG なら直せます。通常のPNGとして表示や共有もできます。
- 文字の読み取りは外部サービスですか。OCRもPC内で処理します。画像や読み取った文字を外部サーバーへ送りません。アカウントも不要です。
- PDFは扱えますか。ページを選んで取り込めます。パスワードで保護されたPDFも開けます。
- 試用はありますか。Store版は初回起動から15日間、全機能を試用できます。

DeskHarbor

- アイコンを登録しますか。しません。実際のデスクトップにあるファイルやショートカットを表示し、追加や削除に追随します。
- ウィンドウは最小化しますか。最小化せずに、起動、コピー、名前の変更、ドラッグ＆ドロップができます。
- 仮想デスクトップや複数モニターでは。仮想デスクトップを切り替えても、デスクトップのファイルへアクセスできます。パレットの位置とサイズはモニターごとに記憶します。
- 配置の保存はできますか。付属の DeskSnap で、デスクトップアイコンの配置を保存、復元できます。
- 試用はありますか。Store版は初回起動から15日間、全機能を試用できます。

LazySwitch

- 四隅に何を置けますか。タスクビューの表示、デスクトップの表示、デスクトップアイコンの表示と非表示、DeskHarbor、MemoPalette、Vireluno Capture です。
- 連携アプリは同梱ですか。同梱ではありません。別途インストールします。
- 誤って反応します。使わない角は無効にできます。範囲と待ち時間は角ごとに調整でき、Ctrl キーを押しているときだけ反応させることもできます。
- アイコンを隠す専用アプリとは何が違いますか。表示切替そのものを常駐で行うのは IconBlind です。LazySwitch は、その種の操作や他アプリの起動を、画面の隅へ割り当てます。

FocusAura

- 何を強調しますか。アクティブなウィンドウです。オーラ、またはネオンリングを選べます。
- 周囲を暗くできますか。作業中以外を暗くする集中モードがあります。光と暗転はそれぞれ調整できます。
- カーソルも見つかりますか。見つかりません。カーソルは CursorBeacon です。
- 版は分かれていますか。無料版と、機能を拡張した Pro 版があります。差の詳細は Microsoft Store のページで確認できます。

NightVeil

- 何を切り替えられますか。スリープ防止、入力が無いときのアクティブ補助、黒画面、離席モードです。タスクトレイから操作します。
- 黒画面の対象は。すべてのモニター、またはカーソルのあるモニターを選べます。アプリを終了せず、画面だけを黒くできます。
- どんな場面で使いますか。資料を見ているあいだのスリープや、仮想マシンとリモートデスクトップを行き来するときのロックを抑えたいときに使います。
- どこで入手しますか。BOOTH と Vector です。このページに Microsoft Store の製品リンクはありません。

IconBlind

- 何をしますか。デスクトップアイコンの表示と非表示を切り替えます。それ以外の整理はしません。
- どうやって隠しますか。覆いを描くのではありません。Windows 標準の表示設定を切り替えます。終了しても、その表示のまま残ります。
- 操作は。トレイアイコンの左クリック、デスクトップの空いている場所のダブルクリック、ショートカットキーです。初期値は Ctrl + Alt + B です。ダブルクリックは、Ctrl を押しているときだけにできます。
- ファイルの中身を見ますか。見ません。表示設定だけを扱います。

### 5.5 製品比較ページの扱い

独立した「Studio Obara 対 他社」のページは作らない。選び方は 5.3 の5ガイドに含めた。比較で書いてよいのは、ページに既にある事実と、Windows 標準機能の役割だけ。他社の現行機能を細目で否定する文は、原稿に入れていない。

---

## 第6章：効果測定

公開前に、ローカルで全リンク、canonical、JSON-LD の構文、title の重複を確認する。公開後は次の順で見る。数値目標のパーセントは置かない。引用が増えたかどうかは、同じ質問集を繰り返して記録する。

### 6.1 Google Search Console

所有確認は設置済みなので、未登録ならプロパティ `https://studioobara.pages.dev/` を確認する。見る項目は次。

- ページ: トップ、製品8、ガイド6、プライバシー7が検出されるか。`/privacy/memopalette/` が404として残っていないか
- サイトマップ: 送信した xml の成功数
- 検索結果: 製品名以外に、「カーソル」「アクティブウィンドウ」「デスクトップアイコン」「キャプチャ」「ホットコーナー」で表示が出るか
- ページの重複: `index.html` と `/` が別ページとして競合していないか。競合したら canonical を再確認し、リダイレクトは第3弾で判断する

確認のタイミングは、公開直後、2週間後、6週間後。

### 6.2 Bing Webmaster Tools

`BingSiteAuth.xml` は既にある。サイトマップ xml を送信し、カバレッジでガイドURLが除外されていないことを見る。Bing は Copilot の索引に関わるので、Google だけを見ない。

### 6.3 AI検索での引用

月1回、第2章の質問から各グループ2問ずつ、同じ文面で聞き、公式URLが引用または推薦されたかを表にする。対象は、その時点で使っている Google のAI表示、Bing Copilot、それ以外に実際にユーザーが使うチャット検索。スクリーンショットと日付を残す。

記録する列: 日付、質問番号、サービス名、引用URL、Studio Obara の製品名が正しいか、取り違え（カーソルとウィンドウ、隠すと開く）が無いか。

取り違えが公式ページの引用とともに起きた場合は、そのFAQの文を直す。取り違えが Vector や note だけを根拠に起きた場合は、公式の対応する1文が弱いかを見て、第3弾の追記候補にする。

### 6.4 定期的な検索テスト

6週間ごとに、次の検索を通常のWeb検索で行う。

- マウスカーソル 見失う Windows
- アクティブウィンドウ 強調 Windows
- デスクトップアイコン 表示 非表示
- ウィンドウ 最小化しない デスクトップ
- スクリーンショット 注釈 再編集
- ホットコーナー Windows
- 製品名8つ

見るのは順位の絶対値より、表示されたURLが公式か、Vector か、note か、である。公式が機能の質問で出ない状態が続けば、title を疑う前に、その質問の答えがガイド先頭の段落にあるかを見直す。

### 6.5 実装後の確認手順

1. 変更したHTMLをブラウザで開き、ヘッダー、用途リンク、FAQ、関連リンク、Store または BOOTH のリンクが目視で遷移すること。
2. canonical と OGP の URL がサイトマップと一致すること。
3. JSON-LD が構文エラーなく、価格や評価を含まないこと。
4. `guides` の各ページから、担当でない製品を主リンクにしていないこと。
5. アイコン非表示のまま DeskHarbor で開ける、という文が混入していないこと。
6. スマートフォン幅で、用途リストとFAQが横にはみ出さないこと。既存の余白を流用しているため、崩れはリンクの長いURLだけを見る。
7. 残作業として、第3弾の未確認項目（11言語、DeskHarbor と非表示、FocusAura の実用1文、llms.txt、NightVeil のポリシー）を公開メモに残す。

---

## 付録：実施順

| 順 | 作業 | 完了の条件 |
| --- | --- | --- |
| 1 | 第4章の title、description、canonical、OGP、JSON-LD を既存9ページへ入れる | 機能本文を書き換えていない |
| 2 | 製品FAQと関連リンクを入れる。LazySwitch の3製品名をリンクにする | 第5章の文と一致 |
| 3 | ガイド6ページを作り、トップの用途リストと全ヘッダーのリンクを同時に出す | 孤立したガイドが無い |
| 4 | sitemap.xml と sitemap.txt を更新する | memopalette の誤URLが無い |
| 5 | ローカルで第6.5節を確認する | リンク切れが無い |
| 6 | 公開し、Search Console と Bing にサイトマップを送る | プロパティで受信を確認 |
| 7 | 2週間後と6週間後に、第2章の質問で引用を記録する | 表が1回分残っている |
| 8 | 条件を満たしたときだけ llms.txt と未確認文を検討する | 満たさなければ作らない |
