# Studio Obara 公式サイト（エージェント向け）

## 公開先

| 役割 | URL / リモート |
|------|----------------|
| **本番（正規 URL）** | https://studioobara.github.io/ — `github-pages` → `studioobara/studioobara.github.io` |
| **旧 URL（301 のみ）** | https://studioobara.pages.dev/ — `origin` → `OBARA-Makoto/studio-obara`（Cloudflare Pages、`_redirects` が効く） |

- 正規オリジンは **`docs/i18n/languages.mjs` の `ORIGIN`**（`https://studioobara.github.io`）。HTML の canonical・sitemap・JSON-LD はビルドでここから生成される。
- **`_redirects` は Cloudflare 専用**。github.io では無視される。pages.dev の 301 を維持するには **`origin` へも push** する。

## コンテンツ変更後の手順

1. 文言・構造: `docs/i18n/pages/*.mjs`、必要なら `docs/i18n/translations/<lang>/*.mjs`
2. Setora 設定一覧行: `node docs/i18n/data/gen-setora-rows.mjs`（`B:\WindowsRefine` のカタログを読む）
3. **必須:** `node docs/i18n/build.mjs`（ルートの `*.html`・各 `*/index.html`（末尾 `/` 用ミラー）・`sitemap.xml` を再生成）
4. プライバシー HTML は `privacy/*.html`（ビルド対象外）。必要なら `scripts/patch-privacy-seo.mjs`
5. 任意: `node docs/i18n/validate.mjs`、`node scripts/check-canonical-path.mjs`、デプロイ後 `node scripts/check-live-urls.mjs`（sitemap 全 URL + 末尾 `/`）
6. **push（両方）:**
   ```bash
   git -c http.sslBackend=openssl push origin main
   git -c http.sslBackend=openssl push github-pages main
   ```
   Windows で `origin` push が SSL エラーになるときは上記の `http.sslBackend=openssl` を使う。

## 触らない／注意

- 生成 HTML を手編集しない（`build.mjs` で上書きされる）。
- `BingSiteAuth.xml` はリポジトリルートに置く（Bing 所有確認）。
- Store・note 等に貼った **pages.dev** の URL は 301 で github.io に飛ぶ。新規記載は **github.io** 推奨。
- IndexNow: `node scripts/indexnow-submit.mjs`（ホストは github.io）。

## コミット

ユーザーが明示したときだけ commit / push。メッセージは変更の「why」を短く。