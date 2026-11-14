# 11言語ページの生成

製品ページは **共通テンプレート + 言語別テキスト** から生成します（HTMLを直接編集しない）。

```
node docs/i18n/build.mjs
```

| ファイル | 役割 |
| --- | --- |
| `languages.mjs` | 11言語の定義（`html lang` / hreflang コード、URL接頭辞、言語名、OGロケール） |
| `chrome.mjs` | ヘッダー・フッター・見出し・ボタンなど共通UI文言（言語別） |
| `pages/<slug>.mjs` | 製品ページ本文（title / description / 見出し / alt / FAQ など、言語別） |
| `build.mjs` | テンプレート。マークアップ・構造化データ・hreflang・sitemap 更新はここだけ |
| `/lang-switch.js` | 言語メニューを外側クリック / Esc で閉じる（JSなしでも動作） |

## 対応言語とURL

`ja`（`/slug`）, `en`（`/en/slug`）, `ko`, `zh-Hans`（`/zh-hans/`）, `zh-Hant`（`/zh-hant/`）, `fr`, `de`, `it`, `es`, `pt-BR`（`/pt-br/`）, `pl`。
`x-default` は日本語URL。サーバー側の自動リダイレクトはしない。

初回訪問時は `/locale-pref.js` がブラウザ言語に合わせて同一ページの言語版へクライアント側で誘導する（日本語ルートURLのみ。`/en/` など言語付きURLはそのまま尊重し、選択として `localStorage` に保存）。**検索・AI・プレビュー用クローラでは自動誘導しない**（各言語URLをそのまま読ませる。Google は言語別URLへの自動リダイレクトを推奨しない）。手動の言語切替は `lang-switch.js` 経由で `localStorage`（キー `studioobara.lang`）に保存し、以降はブラウザ判定より優先する。Cookie は使わない。

## ページを追加する手順

1. `pages/focusaura.mjs` をコピーして `pages/<slug>.mjs` を作り、11言語すべてのテキストを書く（1言語でも欠けるとビルドが止まる）。
2. 本文中のリンクは `<a href="@スラッグ">`（例 `@cursorbeacon` `@guides/hot-corner`）と書く。その言語に翻訳版があればそのURL、まだ無ければ `/en/…`（`hreflang="en"` 付き）に自動で解決される。
3. `node docs/i18n/build.mjs` を実行 → 22 → 33 … ページが生成され、`sitemap.xml`（hreflang付き）も更新される。

## 翻訳の方針

- 直訳しない。各国のWindows公式表記（タスクビュー／Task View／작업 보기／Vue des tâches／Aufgabenansicht …）と、現地で検索される言い方（macOS由来の「hot corners」＝fr: coins actifs / de: Aktive Ecken / it: angoli attivi / es: esquinas activas / pt-BR: cantos ativos / pl: aktywne rogi 等）を使う。
- ブランド名・アプリ名・ストア名（Studio Obara / Microsoft Store / Vector / BOOTH）は翻訳しない。
- title・meta description・見出し・画像 alt・FAQ（構造化データ含む）まで言語ごとに最適化する。
