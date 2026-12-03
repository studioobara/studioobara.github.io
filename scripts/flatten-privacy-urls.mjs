import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const ORIGIN = "https://studioobara.github.io";
const SLUGS = [
  "deskharbor",
  "lazyswitch",
  "memopalette",
  "vireluno",
  "cursorbeacon",
  "focusaura",
  "iconblind",
  "nightveil",
];

for (const slug of SLUGS) {
  const dir = path.join(ROOT, "privacy", slug);
  const src = path.join(dir, "index.html");
  const dest = path.join(ROOT, "privacy", `${slug}.html`);
  if (!fs.existsSync(src)) {
    console.warn("skip", slug);
    continue;
  }
  let html = fs.readFileSync(src, "utf8");
  const withSlash = `${ORIGIN}/privacy/${slug}/`;
  const noSlash = `${ORIGIN}/privacy/${slug}`;
  html = html.split(withSlash).join(noSlash);
  fs.writeFileSync(dest, html);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log("wrote", path.relative(ROOT, dest));
}