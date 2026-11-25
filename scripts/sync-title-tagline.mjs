import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS } from "../docs/i18n/languages.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PAGES_DIR = path.join(ROOT, "docs/i18n/pages");
const TRANS = path.join(ROOT, "docs/i18n/translations");

const PRODUCT_FILES = [
  "memopalette.mjs",
  "cursorbeacon.mjs",
  "vireluno.mjs",
  "deskharbor.mjs",
  "iconblind.mjs",
  "nightveil.mjs",
];

function wantTitle(name, tagline) {
  return `${name} | ${tagline} | Studio Obara`;
}

function patchTitleInText(text, want) {
  if (text.includes(`title: \``)) {
    return text.replace(/title:\s*`[^`]*`/, `title: \`${want.replace(/\\/g, "\\\\").replace(/`/g, "\\`")}\``);
  }
  if (text.includes('"title"')) {
    const esc = want.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return text.replace(/"title":\s*"[^"]*"/, `"title": "${esc}"`);
  }
  const esc = want.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return text.replace(/title:\s*"[^"]*"/, `title: "${esc}"`);
}

let updated = 0;

for (const f of PRODUCT_FILES) {
  const p = (await import(pathToFileURL(path.join(PAGES_DIR, f)).href)).default;
  const name = p.name;

  for (const code of ["ja", "en"]) {
    const t = p.langs[code];
    if (!t?.tagline) continue;
    const want = wantTitle(name, t.tagline);
    let fp = path.join(PAGES_DIR, f);
    let text = fs.readFileSync(fp, "utf8");
    const blockRe = new RegExp(`("${code}"|${code}):\\s*\\{[\\s\\S]*?\\n    \\},`, "m");
    const block = text.match(blockRe)?.[0];
    if (!block || !block.includes("title:")) continue;
    const newBlock = patchTitleInText(block, want);
    if (newBlock !== block) {
      text = text.replace(block, newBlock);
      fs.writeFileSync(fp, text, "utf8");
      updated++;
    }
  }

  for (const l of LANGS) {
    if (l.code === "ja" || l.code === "en") continue;
    const tf = path.join(TRANS, l.code, f);
    if (!fs.existsSync(tf)) continue;
    const mod = (await import(pathToFileURL(tf).href)).default;
    if (!mod.tagline) continue;
    const want = wantTitle(name, mod.tagline);
    const text = fs.readFileSync(tf, "utf8");
    const next = patchTitleInText(text, want);
    if (next !== text) {
      fs.writeFileSync(tf, next, "utf8");
      updated++;
    }
  }
}

console.log("updated", updated);