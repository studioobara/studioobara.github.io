import fs from "fs";
import path from "path";

function walk(d, acc = []) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const st = fs.statSync(p);
    if (st.isDirectory() && f !== "node_modules" && f !== ".git") walk(p, acc);
    else if (f.endsWith(".html")) acc.push(p);
  }
  return acc;
}

const root = path.resolve(import.meta.dirname, "..");
const files = walk(root);
const shortTitle = [];
const shortDesc = [];

for (const f of files) {
  const h = fs.readFileSync(f, "utf8");
  const tm = h.match(/<title>([^<]*)<\/title>/);
  const dm =
    h.match(/name="description"[^>]*content="([^"]*)"/i) ||
    h.match(/content="([^"]*)"[^>]*name="description"/i);
  const title = tm ? tm[1] : "";
  const desc = dm ? dm[1] : "";
  const rel = path.relative(root, f).replace(/\\/g, "/");
  if (title && [...title].length < 35) shortTitle.push({ rel, len: [...title].length, title });
  if (!desc) shortDesc.push({ rel, len: 0, desc: "(missing)" });
  else if ([...desc].length < 120) shortDesc.push({ rel, len: [...desc].length, desc });
}

shortTitle.sort((a, b) => a.len - b.len);
shortDesc.sort((a, b) => a.len - b.len);

console.log("Total HTML", files.length);
console.log("Short titles (<35 codepoints):", shortTitle.length);
for (const x of shortTitle.slice(0, 40)) console.log(x.len, x.rel, "|", x.title);
console.log("---");
console.log("Short/missing desc (<120):", shortDesc.length);
for (const x of shortDesc.slice(0, 40)) console.log(x.len, x.rel);