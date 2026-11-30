// Add WebPage + WebSite JSON-LD on locale homepages (helps locale indexing).
import fs from "node:fs";
import path from "node:path";
import { LANGS } from "../docs/i18n/languages.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const ORIGIN = "https://studioobara.pages.dev";

const homeFiles = ["index.html"];
for (const l of LANGS) {
  if (l.prefix) homeFiles.push(path.join(l.prefix, "index.html"));
}

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

for (const rel of homeFiles) {
  const file = path.join(ROOT, rel);
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('"@type": "WebPage"') && html.includes("isPartOf")) {
    console.log("skip", rel);
    continue;
  }
  const canon = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const desc =
    html.match(/name="description" content="([^"]+)"/)?.[1] ??
    html.match(/content="([^"]+)" name="description"/)?.[1];
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  if (!canon || !desc || !title || !lang) {
    console.warn("missing meta", rel);
    continue;
  }
  const block = `    {
      "@type": "WebPage",
      "@id": "${canon}#webpage",
      "name": "${esc(title)}",
      "url": "${canon}",
      "description": "${esc(desc)}",
      "inLanguage": "${lang}",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "${canon}#website",
        "name": "Studio Obara",
        "url": "${canon}",
        "inLanguage": "${lang}",
        "publisher": {
          "@id": "${ORIGIN}/#org"
        }
      },
      "publisher": {
        "@id": "${ORIGIN}/#org"
      }
    },
`;
  html = html.replace(
    /(\s*\},\s*\n\s*\{\s*\n\s*"@type": "ItemList")/,
    `    },\n${block}    {\n      "@type": "ItemList"`
  );
  if (!html.includes('"@type": "WebPage"')) {
    console.warn("no insert", rel);
    continue;
  }
  fs.writeFileSync(file, html);
  console.log("ok", rel);
}