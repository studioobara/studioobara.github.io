// Structural check of translations against the Japanese source copy.
//
//   node docs/i18n/validate.mjs            # every language that has a translations/<lang>/ folder
//   node docs/i18n/validate.mjs ko fr      # only these languages
//
// Checks per page: same fields/array lengths as ja, no empty strings, identical link tokens (@slug#hash),
// same number of <a> tags, identical ids / keys / flags, no raw "&" or "<" in plain-text fields,
// title ends with "| Studio Obara" when ja's does, and no leftover Japanese kana in non-CJK languages.

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS } from "./languages.mjs";

const DIR = import.meta.dirname;
const PAGES = path.join(DIR, "pages");
const OPTIONAL = new Set(["disclaimer"]); // may be omitted in translations
const KEEP_EXACT = new Set(["key", "id", "to", "hl"]); // must equal the ja value
const HTML_FIELDS = new Set(["p", "a", "related", "body", "list", "guideLinks", "aboutP", "cards"]);

const wanted = process.argv.slice(2);
const langs = LANGS.filter((l) => l.code !== "ja" && l.code !== "en").filter(
  (l) => (wanted.length ? wanted.includes(l.code) : fs.existsSync(path.join(DIR, "translations", l.code)))
);

const tokens = (s) => [...String(s).matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]).sort().join("|");
let errors = 0;
const err = (lang, file, where, msg) => {
  errors++;
  console.log(`  [${lang}] ${file} ${where}: ${msg}`);
};

function walk(ja, tr, ctx, where, field) {
  const { lang, file } = ctx;
  if (typeof ja === "string") {
    if (typeof tr !== "string") return err(lang, file, where, "expected string");
    if (!tr.trim()) return err(lang, file, where, "empty");
    if (KEEP_EXACT.has(field)) {
      if (tr !== ja) err(lang, file, where, `must equal "${ja}"`);
      return;
    }
    if (tokens(ja) !== tokens(tr)) err(lang, file, where, `link tokens differ: ja=[${tokens(ja)}] tr=[${tokens(tr)}]`);
    if (ja === "@note" && tr !== "@note") err(lang, file, where, 'must be "@note" (reuses the page note)');
    if (/^@note$/.test(tr) && ja !== "@note") err(lang, file, where, 'unexpected "@note"');
    const htmlField =
      [...ctx.path].some((p) => HTML_FIELDS.has(p)) || HTML_FIELDS.has(field) || /<a /.test(ja);
    if (!htmlField && /[<>]|&(?!#?\w+;)/.test(tr)) err(lang, file, where, "plain-text field must not contain < > & (write them literally; the builder escapes)");
    if (htmlField && !where.includes(".rowsCatalog") && /&(?!#?\w+;)/.test(tr))
      err(lang, file, where, 'bare "&" in an HTML field: use &amp;');
    if (!["zh-Hans", "zh-Hant", "ko"].includes(lang) && /[\u3040-\u30ff\u4e00-\u9fff]/.test(tr)) err(lang, file, where, "contains CJK characters");
    if (lang === "ko" && /[\u3040-\u30ff]/.test(tr)) err(lang, file, where, "contains kana");
    return;
  }
  if (typeof ja === "boolean") {
    if (tr !== ja) err(lang, file, where, `must be ${ja}`);
    return;
  }
  if (Array.isArray(ja)) {
    if (!Array.isArray(tr)) return err(lang, file, where, "expected array");
    if (ja.length !== tr.length) err(lang, file, where, `length ${tr.length}, ja has ${ja.length}`);
    ja.forEach((v, i) => tr[i] !== undefined && walk(v, tr[i], { ...ctx, path: [...ctx.path, field] }, `${where}[${i}]`, field));
    return;
  }
  if (ja && typeof ja === "object") {
    if (!tr || typeof tr !== "object" || Array.isArray(tr)) return err(lang, file, where, "expected object");
    for (const k of Object.keys(ja)) {
      if (!(k in tr)) {
        if (!OPTIONAL.has(k) && !(field === "end" && (k === "h2" || k === "btn"))) err(lang, file, where, `missing "${k}"`);
        continue;
      }
      walk(ja[k], tr[k], { ...ctx, path: [...ctx.path, field] }, `${where}.${k}`, k);
    }
    for (const k of Object.keys(tr)) if (!(k in ja) && !(field === "end")) err(lang, file, where, `unexpected "${k}"`);
  }
}

for (const l of langs) {
  console.log(`\n== ${l.code} (${l.name})`);
  const tdir = path.join(DIR, "translations", l.code);
  const files = fs.readdirSync(PAGES).filter((f) => f.endsWith(".mjs") && !["focusaura.mjs", "lazyswitch.mjs"].includes(f));
  let ok = 0;
  for (const f of files) {
    const tf = path.join(tdir, f);
    if (!fs.existsSync(tf)) {
      err(l.code, f, "", "translation file missing");
      continue;
    }
    const page = (await import(pathToFileURL(path.join(PAGES, f)).href)).default;
    const tr = (await import(pathToFileURL(tf).href + `?t=${Date.now()}`)).default;
    const before = errors;
    walk(page.langs.ja, tr, { lang: l.code, file: f, path: [] }, "", "");
    const t = tr.title;
    if (/\| Studio Obara$/.test(page.langs.ja.title) && !/\| Studio Obara$/.test(t || "")) err(l.code, f, ".title", 'must end with "| Studio Obara"');
    if (errors === before) ok++;
  }
  console.log(`  ${ok}/${files.length} files OK`);
}
console.log(errors ? `\n${errors} problem(s).` : "\nAll good.");
process.exit(errors ? 1 : 0);
