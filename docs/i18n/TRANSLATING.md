# 翻訳作業ガイド（9言語: ko / zh-Hans / zh-Hant / fr / de / it / es / pt-BR / pl）

日本語（`ja`）が原文、英語（`en`）は「英語圏向けに SEO 調整した版」です。**どちらも直訳しないこと**。
各国語は、その国の Windows 利用者が実際に使い、検索する言い方で一から書き直します。

## 1. 何を書くか

`docs/i18n/pages/` の各ファイル（`home.mjs`, `memopalette.mjs`, `cursorbeacon.mjs`, `vireluno.mjs`, `deskharbor.mjs`,
`nightveil.mjs`, `iconblind.mjs`, `guides-*.mjs`）の `langs.ja` と **同じ構造** で、1言語ぶんを次の場所に書きます。

```
docs/i18n/translations/<lang>/<ページファイル名>.mjs     例: docs/i18n/translations/de/vireluno.mjs
```

```js
export default {
  title: "…",
  desc: "…",
  // langs.ja と同じキー・同じ配列の長さ
};
```

- ページごとに 1 ファイル、計 13 ファイル（`focusaura` と `lazyswitch` は全言語完成済みなので不要。**用語・文体の手本として必ず読む**）。
- `page.langs.ja` にあるキーは `disclaimer`（ホームのみ・任意）以外すべて必要。配列の長さも ja と同じにする。
- `end.h2` / `end.btn` が ja に無い場合は書かない（共通文言が使われる）。ある場合は訳す。
- 画像ファイル名・`key`・`id`・`to`・`hl`・`@リンク` は触らない（ja と同一にする）。

## 2. 書き方のルール

1. **直訳禁止。** 現地の Windows 公式表記・IT 用語・検索される自然な言い回しを使う（`GLOSSARY.md`）。
2. **SEO。** `title`（概ね 60 文字以内、末尾は ja と同じく ` | Studio Obara`）、`desc`（概ね 150〜160 文字以内、検索意図に合う言葉を自然に）、
   見出し（`tagline` / `h` / `q` / `h1` など）、画像 `alt` を、その言語の検索語を意識して最適化する。**各言語で文として自然であることを最優先**し、語の継ぎ足し・同義語の二重掛け・`Windows` ラベルのだけの title はしない。製品ページの `title` は `tagline` と同一にする。ガイドの `title` は `h1` と同一にする。
   ja に無い情報を足さない（機能や制限を勝手に増減しない）。
3. **固有名詞は訳さない**: Studio Obara, MemoPalette, CursorBeacon, Vireluno（Vireluno PNG, Vireluno Capture）, DeskHarbor（DeskSnap, PinnedApps）,
   LazySwitch, FocusAura, NightVeil, IconBlind, Microsoft Store, Vector, BOOTH, OneDrive, Obsidian, OneNote, Notion, Skitch, Excel, Hidemaru Editor 等。
   Windows の機能名（タスクビュー等）はその言語の **Windows 公式表記**。
4. **リンク**: HTML を含む項目の `<a href="@slug">…</a>` はそのまま残し、リンクテキストだけ訳す。`@slug` や `#hash` を書き換えない。
   リンク数も ja と同じ（バリデータが確認）。
5. **プレーンテキスト項目**（`title`, `desc`, `h`, `q`, `cap`, `alt`, `category`, `tagline`, `lead`, `note`, `meta` など）には `<` `>` `&` を書かない
   （`&` は「and」にするか、表現を変える）。**HTML 項目**（`features[].p`, `faq[].a`, `related[]`, `concept…p[]`, `body` の段落, `guideLinks`, `aboutP`）で `&` が必要なら `&amp;`。
6. `faq[].a === "@note"` はそのまま `"@note"`（ページの `note` を再利用する）。
7. 文体は丁寧で自然な製品ページの文体。語尾・敬称はその言語の慣習に合わせる（ja の「です・ます」を機械的に写さない）。
   ドイツ語・フランス語・ポーランド語などは語が長いので、ボタン・見出し・`meta`・`category` は **短く** 書く（カード見出し 1 行に収まる長さが理想）。
8. 数字・単位・ショートカット（Ctrl + Alt + B、Ctrl+F1、150 KB、15 日間）は事実どおり。日付・通貨表記は不要。
9. 各言語が **自然に読めること** を最優先。ja と en の両方を読み、意味の取り違えがないか確認する（ja が原典）。
10. ファイル全体は JSON として読めるように、キーも文字列も二重引用符、末尾はカンマ可。`export default { … };`

## 3. ページごとの注意

- **home**: `h1`（2 行）、`apps[].meta`（カードの短い分類。1〜3 語）、`guideLinks`（ガイドへの「悩み」リンク。ja と同じ順序）。
  `langP` は「すべてのアプリは 11 言語に対応」の文。**このサイトも 11 言語で読める**ことが分かる自然な文にしてよい。
  `aboutP` は ja と同数の段落。`compassAlt` は「製図用の 3 本のコンパス」を現地語で（画像の説明）。
- **guides-***: `body` は文字列（HTML 段落）と `{h2, id}`（見出し）・`{list: […]}` が混在。構造は ja と同じ順序。
- **nightveil**: Microsoft Store ではなく BOOTH（と Vector）で配布。FAQ「どこで入手できますか？」はその事実のまま。
- **vireluno / memopalette / nightveil** には `concept` や `gallery` がある（`cards[].p[]` は段落の配列）。
- **iconblind** の「デスクトップアイコンの表示」は Windows の「デスクトップ アイコンの表示」設定。その言語の Windows の文言に合わせる。
- 「ホットコーナー」は macOS 由来の言葉。各言語での検索語は `GLOSSARY.md`。

## 4. 検証

書き終えたら必ず次を実行し、エラーが 0 になるまで直す。

```
node docs/i18n/validate.mjs <lang>
node docs/i18n/build.mjs        # 全ページを生成（エラーなく終わること）
```
