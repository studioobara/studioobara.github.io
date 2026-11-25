import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS } from "../docs/i18n/languages.mjs";

const PAGES_DIR = path.resolve(import.meta.dirname, "../docs/i18n/pages");
const pages = {};
for (const f of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mjs")).sort()) {
  const p = (await import(pathToFileURL(path.join(PAGES_DIR, f)).href)).default;
  for (const l of LANGS) {
    const tf = path.join(import.meta.dirname, "../docs/i18n/translations", l.code, f);
    if (!p.langs[l.code] && fs.existsSync(tf)) {
      p.langs[l.code] = (await import(pathToFileURL(tf).href)).default;
    }
  }
  pages[p.key === "" ? "home" : p.key || f.replace(".mjs", "")] = p;
}

function titleMid(title) {
  const parts = title.split("|").map((s) => s.trim());
  if (parts.length <= 2) return parts[parts.length - 1] ?? title;
  return parts.slice(1, -1).join(" | ");
}

const problems = [];

for (const [key, p] of Object.entries(pages)) {
  const kind = p.type || (key.startsWith("guides") ? "guide" : key === "home" ? "home" : "product");
  for (const l of LANGS) {
    const t = p.langs?.[l.code];
    if (!t?.title) continue;
    const mid = titleMid(t.title);
    const tag = t.tagline?.replace(/\s+/g, "") ?? "";
    const midNorm = mid.replace(/\s+/g, "");

    if (kind === "product" && tag && l.code === "ja") {
      if (midNorm !== tag && !mid.includes(t.tagline)) {
        problems.push({
          kind: "ja-product-title-not-tagline",
          key,
          lang: l.code,
          title: mid,
          tagline: t.tagline,
        });
      }
    }

    if (kind === "product" && t.tagline) {
      const tp = t.tagline.replace(/[。．.!?，,、\s]/g, "");
      const mp = mid.replace(/[。．.!?，,、\s]/g, "");
      if (mp.startsWith(tp.slice(0, 8)) && mp.length > tp.length + 4) {
        problems.push({
          kind: "tagline-plus-extra",
          key,
          lang: l.code,
          title: mid,
          tagline: t.tagline,
          tail: mid,
        });
      }
    }

    if (
      /^Windows\s*(10|11)/.test(mid) ||
      /^Windows[\s\u4e00-\u9fff]/.test(mid) ||
      /\|\s*Windows\s*(10|11)/.test(t.title)
    ) {
      const after = mid.replace(/^Windows\s*(10\/11|10|11)\s*/i, "").trim();
      if (after.length < 25 && kind === "product") {
        problems.push({ kind: "windows-keyword-title", key, lang: l.code, title: mid, tagline: t.tagline });
      }
    }

    if (/프로그램\s*\(Windows|工具|ツール\s*\(Windows/i.test(mid)) {
      problems.push({ kind: "seo-paren-stuff", key, lang: l.code, title: mid });
    }
  }
}

console.log("problems", problems.length);
for (const x of problems) {
  console.log(`${x.kind}\t${x.lang}\t${x.key}\t${x.title}${x.tagline ? "\t(tag: " + x.tagline + ")" : ""}`);
}