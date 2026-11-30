import fs from "node:fs";
import path from "node:path";

const dir = path.resolve(import.meta.dirname, "..", "privacy");
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".html"))) {
  const file = path.join(dir, f);
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('name="robots"')) {
    console.log("skip", f);
    continue;
  }
  html = html.replace(
    /(<meta name="viewport"[^>]*>)/i,
    '$1<meta name="robots" content="noindex, follow">'
  );
  fs.writeFileSync(file, html);
  console.log("ok", f);
}