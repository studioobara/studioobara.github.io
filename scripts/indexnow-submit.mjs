// Notify Bing/Yandex/etc. after deploy. Reads sitemap.xml and POSTs to IndexNow.
import fs from "node:fs";
import path from "node:path";

const HOST = "studioobara.github.io";
const KEY = "a7e3c9f12b4d6085";
const ORIGIN = `https://${HOST}`;
const ROOT = path.resolve(import.meta.dirname, "..");
const BATCH = 10_000;

const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (!urls.length) {
  console.error("No URLs in sitemap.xml");
  process.exit(1);
}

for (let i = 0; i < urls.length; i += BATCH) {
  const urlList = urls.slice(i, i + BATCH);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `${ORIGIN}/${KEY}.txt`,
      urlList,
    }),
  });
  console.log(`batch ${i / BATCH + 1}: HTTP ${res.status}`, (await res.text()).slice(0, 200));
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

console.log(`Submitted ${urls.length} URL(s) to IndexNow.`);