// HEAD-check sitemap URLs (+ trailing slash) on the live site.
import fs from "node:fs";
import path from "node:path";

const ORIGIN = "https://studioobara.github.io";
const ROOT = path.resolve(import.meta.dirname, "..");
const EXTRA = [
  "/robots.txt",
  "/sitemap.xml",
  "/BingSiteAuth.xml",
  "/a7e3c9f12b4d6085.txt",
  "/privacy/IconBlind",
  "/privacy/IconBlind/",
  "/privacy/MemoPalette",
  "/privacy/memopal",
];

const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = [...new Set([...locs.map((u) => [u, u + "/"]).flat(), ...EXTRA.map((p) => ORIGIN + p)])];

async function head(url) {
  const res = await fetch(url, { method: "HEAD", redirect: "manual" });
  return res.status;
}

const bad = [];
for (const url of urls) {
  const status = await head(url);
  if (status !== 200) bad.push({ url, status });
}

console.log(JSON.stringify({ checked: urls.length, bad: bad.length, items: bad }, null, 2));
process.exit(bad.length ? 1 : 0);