import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const i18n = path.join(ROOT, "docs", "i18n");

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith(".mjs")) out.push(p);
  }
  return out;
}

const fillers = [
  /。?\s*详情请参阅 Studio Obara 官网说明。?/g,
  /。?\s*詳情請參閱 Studio Obara 官網說明。?/g,
  /\s*詳情請參閱 Studio Obara 官網說明。?\s*詳情請參閱 Studio Obara 官網說明。?/g,
  /\s*详情请参阅 Studio Obara 官网说明。?\s*详情请参阅 Studio Obara 官网说明。?/g,
];

let n = 0;
for (const file of walk(i18n)) {
  let text = fs.readFileSync(file, "utf8");
  const orig = text;
  for (const re of fillers) text = text.replace(re, "。");
  text = text.replace(/。{2,}/g, "。");
  text = text.replace(/"\s+"/g, '"');
  if (text !== orig) {
    fs.writeFileSync(file, text, "utf8");
    n++;
  }
}
console.log("cleaned", n, "files");