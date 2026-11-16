// Plain sitemap (loc + lastmod). hreflang stays in each page <head>.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS, ORIGIN } from "../docs/i18n/languages.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PAGES_DIR = path.join(ROOT, "docs/i18n/pages");
const I18N_DIR = path.join(ROOT, "docs/i18n");
const byCode = Object.fromEntries(LANGS.map((l) => [l.code, l]));

const pages = {};
for (const f of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = await import(pathToFileURL(path.join(PAGES_DIR, f)).href);
  const p = mod.default;
  for (const l of LANGS) {
    const tf = path.join(I18N_DIR, "translations", l.code, f);
    if (!p.langs[l.code] && fs.existsSync(tf)) {
      p.langs[l.code] = (await import(pathToFileURL(tf).href)).default;
    }
  }
  pages[p.key] = p;
}
const pageList = [
  ...[
    "",
    "memopalette",
    "cursorbeacon",
    "vireluno",
    "deskharbor",
    "lazyswitch",
    "focusaura",
    "nightveil",
    "iconblind",
    "guides/",
    "guides/find-cursor",
    "guides/active-window",
    "guides/desktop",
    "guides/screenshot",
    "guides/hot-corner",
  ]
    .filter((k) => pages[k])
    .map((k) => pages[k]),
];
for (const k of Object.keys(pages)) if (!pageList.includes(pages[k])) pageList.push(pages[k]);

const urlPath = (code, key) => {
  const p = byCode[code].prefix;
  return p ? `/${p}/${key}` : `/${key}`;
};

const today = new Date().toISOString().slice(0, 10);
const PRIVACY = [
  "deskharbor",
  "lazyswitch",
  "memopalette",
  "vireluno",
  "cursorbeacon",
  "focusaura",
  "iconblind",
  "nightveil",
];

const entries = [];
for (const slug of PRIVACY) {
  entries.push(`  <url>\n    <loc>${ORIGIN}/privacy/${slug}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>`);
}
for (const p of pageList) {
  for (const l of LANGS) {
    if (!p.langs?.[l.code]) continue;
    entries.push(
      `  <url>\n    <loc>${ORIGIN + urlPath(l.code, p.key)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
    );
  }
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries.join("\n") +
  "\n</urlset>\n";
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");
console.log(`Wrote ${entries.length} URLs, ${Buffer.byteLength(xml)} bytes`);