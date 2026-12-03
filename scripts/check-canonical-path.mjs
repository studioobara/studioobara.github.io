import fs from "node:fs";
import path from "node:path";

const ORIGIN = "https://studioobara.github.io";
const ROOT = path.resolve(import.meta.dirname, "..");

function expectedCanonical(rel) {
  rel = rel.replace(/\\/g, "/");
  if (rel === "index.html") return `${ORIGIN}/`;
  if (rel.endsWith("/index.html")) {
    const dir = rel.slice(0, -"index.html".length);
    return `${ORIGIN}/${dir}`;
  }
  return `${ORIGIN}/${rel.replace(/\.html$/, "")}`;
}

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "docs", ".wrangler"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}

function isTrailingSlashMirror(rel) {
  rel = rel.replace(/\\/g, "/");
  if (!rel.endsWith("/index.html")) return false;
  const dir = rel.slice(0, -"/index.html".length);
  return fs.existsSync(path.join(ROOT, `${dir}.html`));
}

function isPrivacyRedirectStub(file) {
  const html = fs.readFileSync(file, "utf8");
  return html.includes('location.replace(') && html.includes("/privacy/");
}

const problems = [];
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file);
  if (rel.startsWith(`docs${path.sep}`)) continue;
  if (isTrailingSlashMirror(rel.replace(/\\/g, "/"))) continue;
  if (isPrivacyRedirectStub(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  const can = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (!can) continue;
  const want = expectedCanonical(rel);
  if (can !== want) problems.push({ rel: rel.replace(/\\/g, "/"), can, want });
}

console.log(JSON.stringify({ problems: problems.length, items: problems }, null, 2));