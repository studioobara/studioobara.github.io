import fs from "node:fs";
import { execFileSync } from "node:child_process";

const xml = fs.readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const bad = [];
for (const u of locs) {
  const out = execFileSync("curl.exe", ["-sI", "-o", "NUL", "-w", "%{http_code} %{redirect_url}", u], {
    encoding: "utf8",
  }).trim();
  const [code, ...rest] = out.split(" ");
  const red = rest.join(" ").trim();
  if (code !== "200" || red) bad.push({ u, code, red: red || null });
}
console.log(JSON.stringify({ total: locs.length, bad: bad.length, sample: bad.slice(0, 30) }, null, 2));