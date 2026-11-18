import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS } from "../docs/i18n/languages.mjs";

const PAGES_DIR = path.resolve(import.meta.dirname, "../docs/i18n/pages");
const pages = {};
for (const f of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = await import(pathToFileURL(path.join(PAGES_DIR, f)).href);
  const p = mod.default;
  for (const l of LANGS) {
    const tf = path.join(import.meta.dirname, "../docs/i18n/translations", l.code, f);
    if (!p.langs[l.code] && fs.existsSync(tf)) {
      p.langs[l.code] = (await import(pathToFileURL(tf).href)).default;
    }
  }
  pages[p.key] = p;
}

const shortDesc = [];
const shortTitle = [];
for (const [key, p] of Object.entries(pages)) {
  for (const l of LANGS) {
    const t = p.langs?.[l.code];
    if (!t?.desc) continue;
    const dlen = [...t.desc].length;
    const tlen = t.title ? [...t.title].length : 0;
    if (dlen < 120) shortDesc.push({ key, lang: l.code, dlen, desc: t.desc });
    if (t.title && tlen < 35) shortTitle.push({ key, lang: l.code, tlen, title: t.title });
  }
}
shortDesc.sort((a, b) => a.dlen - b.dlen);
shortTitle.sort((a, b) => a.tlen - b.tlen);
console.log("short desc", shortDesc.length);
for (const x of shortDesc) console.log(x.dlen, x.lang, x.key, "|", x.desc.slice(0, 60));
console.log("---");
console.log("short title", shortTitle.length);
for (const x of shortTitle) console.log(x.tlen, x.lang, x.key, "|", x.title);