import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS } from "../docs/i18n/languages.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PAGES = path.join(ROOT, "docs/i18n/pages");
const TRANS = path.join(ROOT, "docs/i18n/translations");

function patchTitle(text, want) {
  if (text.includes('title: `')) {
    return text.replace(/title:\s*`[^`]*`/, `title: \`${want.replace(/`/g, "\\`")}\``);
  }
  const esc = want.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return text.replace(/"title":\s*"[^"]*"/, `"title": "${esc}"`).replace(/title:\s*"[^"]*"/, `title: "${esc}"`);
}

let n = 0;
for (const f of fs.readdirSync(PAGES).filter((x) => x.startsWith("guides-") || x === "guides-index.mjs")) {
  const fp = path.join(PAGES, f);
  let pageText = fs.readFileSync(fp, "utf8");
  const p = (await import(pathToFileURL(fp).href)).default;

  for (const code of ["ja", "en"]) {
    const t = p.langs?.[code];
    if (!t?.h1) continue;
    const want = `${t.h1} | Studio Obara`;
    if (t.title === want) continue;
    const re = new RegExp(`("${code}"|${code}):\\s*\\{[\\s\\S]*?\\n    \\},`, "m");
    const block = pageText.match(re)?.[0];
    if (!block) continue;
    const nb = patchTitle(block, want);
    if (nb !== block) {
      pageText = pageText.replace(block, nb);
      n++;
    }
  }
  fs.writeFileSync(fp, pageText, "utf8");

  for (const l of LANGS) {
    if (l.code === "ja" || l.code === "en") continue;
    const tf = path.join(TRANS, l.code, f);
    if (!fs.existsSync(tf)) continue;
    let text = fs.readFileSync(tf, "utf8");
    const mod = (await import(pathToFileURL(tf).href)).default;
    if (!mod.h1) continue;
    const want = `${mod.h1} | Studio Obara`;
    if (mod.title === want) continue;
    const next = patchTitle(text, want);
    if (next !== text) {
      fs.writeFileSync(tf, next, "utf8");
      n++;
    }
  }
}

// guides-index: title from h1 is just "ガイド" - keep ja as descriptive, fix only if h1 better
const gi = path.join(PAGES, "guides-index.mjs");
let giText = fs.readFileSync(gi, "utf8");
const giMod = (await import(pathToFileURL(gi).href)).default;
const jaWant = `Windows活用ガイド | Studio Obara`; // natural, drop keyword list in title
if (giMod.langs.ja.title !== jaWant) {
  giText = giText.replace(
    /"title": "Windows活用ガイド｜デスクトップ・カーソル・スクリーンショット \| Studio Obara"/,
    `"title": "${jaWant}"`
  );
  fs.writeFileSync(gi, giText, "utf8");
  n++;
}

console.log("guide title patches", n);