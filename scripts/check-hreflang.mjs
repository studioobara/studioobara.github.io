import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git" || e.name === "docs") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith(".html") && !p.includes(`${path.sep}docs${path.sep}`)) acc.push(p);
  }
  return acc;
}

const byUrl = new Map();
for (const file of walk(ROOT)) {
  const html = fs.readFileSync(file, "utf8");
  const can = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (!can) continue;
  const alts = [...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => ({
    code: m[1],
    href: m[2],
  }));
  if (!alts.length) continue;
  byUrl.set(can, { file: path.relative(ROOT, file), alts });
}

let problems = 0;
for (const [url, { file, alts }] of byUrl) {
  const map = new Map(alts.map((a) => [a.code, a.href]));
  for (const a of alts) {
    if (a.code === "x-default") continue;
    const target = byUrl.get(a.href);
    if (!target) {
      console.log("missing target page for", a.href, "linked from", file);
      problems++;
      continue;
    }
    const back = target.alts.find((x) => x.href === url);
    if (!back) {
      console.log("no back-link", url, "->", a.href, `(${file})`);
      problems++;
    } else {
      const codes = new Set(target.alts.filter((x) => x.code !== "x-default").map((x) => x.code));
      for (const c of map.keys()) {
        if (c === "x-default") continue;
        if (!codes.has(c)) {
          console.log("hreflang set mismatch", url, "vs", a.href, "missing", c);
          problems++;
        }
      }
    }
  }
}
console.log("problems", problems);