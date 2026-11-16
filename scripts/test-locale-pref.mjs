// Pure logic tests mirroring locale-pref.js (no browser APIs).
import assert from "node:assert/strict";

const PREFIXES = [
  { code: "pt-BR", prefix: "pt-br" },
  { code: "zh-Hans", prefix: "zh-hans" },
  { code: "zh-Hant", prefix: "zh-hant" },
  { code: "en", prefix: "en" },
  { code: "ko", prefix: "ko" },
  { code: "fr", prefix: "fr" },
  { code: "de", prefix: "de" },
  { code: "it", prefix: "it" },
  { code: "es", prefix: "es" },
  { code: "pl", prefix: "pl" },
];
const CODES = ["ja", ...PREFIXES.map((p) => p.code)];

function parsePath(pathname) {
  let path = pathname.replace(/\/index\.html$/i, "").replace(/\.html$/i, "");
  if (/\/index\.html$/i.test(pathname) && path !== "/" && !path.endsWith("/")) path += "/";
  if (!path) path = "/";
  for (const p of PREFIXES) {
    const lead = `/${p.prefix}`;
    if (path === lead || path.startsWith(`${lead}/`)) {
      const rest = path.slice(lead.length) || "/";
      return { code: p.code, rest };
    }
  }
  return { code: "ja", rest: path };
}

function prefixFor(code) {
  return PREFIXES.find((p) => p.code === code)?.prefix ?? "";
}

function toPath(code, rest) {
  if (code === "ja") return rest === "/" ? "/" : rest;
  const pre = prefixFor(code);
  if (rest === "/") return `/${pre}/`;
  return `/${pre}${rest}`;
}

function detectBrowser(list) {
  for (const lang of list) {
    const raw = String(lang).toLowerCase();
    if (raw.startsWith("pt-br") || raw === "pt-br" || raw.startsWith("pt")) return "pt-BR";
    if (raw.startsWith("zh-hans") || raw === "zh-cn" || raw === "zh-sg") return "zh-Hans";
    if (raw.startsWith("zh-hant") || raw === "zh-tw" || raw === "zh-hk" || raw === "zh-mo") return "zh-Hant";
    if (raw.startsWith("zh")) return "zh-Hans";
    const primary = raw.split("-")[0];
    if (CODES.includes(primary) || primary === "ja") {
      if (primary === "ja") return "ja";
      const hit = PREFIXES.find((p) => p.prefix === primary || p.code.toLowerCase() === primary);
      if (hit) return hit.code;
    }
  }
  return "en";
}

/** @returns {string|null} redirect destination pathname or null */
function decide(pathname, stored, browserLangs, { crawler = false } = {}) {
  const current = parsePath(pathname);
  const normalized = stored && CODES.includes(stored) ? stored : null;
  if (!normalized && current.code !== "ja") return null;
  let target = normalized;
  if (!target) {
    if (current.code !== "ja") return null;
    if (crawler) return null;
    target = detectBrowser(browserLangs);
  }
  if (target === current.code) return null;
  return toPath(target, current.rest);
}

const cases = [
  { path: "/", stored: null, langs: ["de-DE"], want: "/de/" },
  { path: "/", stored: null, langs: ["ja"], want: null },
  { path: "/", stored: null, langs: ["sv-SE", "en"], want: "/en/" },
  { path: "/cursorbeacon", stored: null, langs: ["ko-KR"], want: "/ko/cursorbeacon" },
  { path: "/guides/hot-corner", stored: null, langs: ["fr-FR"], want: "/fr/guides/hot-corner" },
  { path: "/de/guides/hot-corner", stored: null, langs: ["en-US"], want: null },
  { path: "/en/cursorbeacon", stored: "de", want: "/de/cursorbeacon" },
  { path: "/en/", stored: "ja", want: "/" },
  { path: "/pt-br/focusaura", stored: null, langs: ["ja"], want: null },
  { path: "/zh-hant/", stored: null, langs: ["de"], want: null },
  { path: "/zh-hans/guides/", stored: "ko", want: "/ko/guides/" },
  { path: "/memopalette", stored: null, langs: ["zh-TW"], want: "/zh-hant/memopalette" },
];

for (const c of cases) {
  const got = decide(c.path, c.stored ?? null, c.langs ?? ["en"]);
  assert.equal(got, c.want, JSON.stringify(c));
}

assert.equal(parsePath("/en").code, "en");
assert.equal(parsePath("/pt-br/guides/").rest, "/guides/");
assert.equal(parsePath("/pt-br/guides/index.html").rest, "/guides/");
assert.equal(decide("/guides/index.html", null, ["ko-KR"]), "/ko/guides/");
assert.equal(decide("/focusaura", null, ["en"], { crawler: true }), null);

console.log(`OK ${cases.length} scenarios`);