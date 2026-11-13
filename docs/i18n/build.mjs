// Generates the product pages for all 11 languages from one template + per-language copy.
//
//   node docs/i18n/build.mjs
//
// Output:  /<slug>.html (ja)   /en/<slug>.html   /ko/…  /zh-hans/…  /zh-hant/…  /fr/…  /de/…  /it/…  /es/…  /pt-br/…  /pl/…
// Also updates sitemap.xml / sitemap.txt for the generated pages (with hreflang alternates).
//
// To add a page:  create docs/i18n/pages/<slug>.mjs (see focusaura.mjs), then re-run the build.
// To add UI text: edit docs/i18n/chrome.mjs.  Layout/markup lives in this file only.

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS, ORIGIN } from "./languages.mjs";
import { CHROME, ADDRESS } from "./chrome.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PAGES_DIR = path.join(import.meta.dirname, "pages");
const byCode = Object.fromEntries(LANGS.map((l) => [l.code, l]));

// ---------- load page data ----------
const pages = {};
for (const f of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = await import(pathToFileURL(path.join(PAGES_DIR, f)).href);
  pages[mod.default.key] = mod.default;
}

// ---------- helpers ----------
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (html) => html.replace(/<[^>]+>/g, "");

/** Does a translated page exist for (lang, key)? ja and en always exist for every site page. */
const exists = (code, key) => code === "ja" || code === "en" || Boolean(pages[key]?.langs?.[code]);

/** Public URL path. key: "" (home), "focusaura", "guides/", "guides/find-cursor" … */
const urlPath = (code, key) => {
  const p = byCode[code].prefix;
  return p ? `/${p}/${key}` : `/${key}`;
};
/** Localized URL, falling back to the English page while a language has no translation yet. */
const href = (code, key) => urlPath(exists(code, key) ? code : "en", key);

const outFile = (code, key) => {
  const p = byCode[code].prefix;
  return path.join(ROOT, ...(p ? [p] : []), `${key}.html`);
};

/** <a href="@slug"> → localized href (adds hreflang="en" when it falls back to English). */
const linkify = (html, code) =>
  html.replace(/<a href="@([^"]+)">/g, (_, key) => {
    const ok = exists(code, key);
    return `<a href="${urlPath(ok ? code : "en", key)}"${!ok && code !== "en" ? ' hreflang="en"' : ""}>`;
  });

const GLOBE =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>';

// ---------- page template ----------
function renderProduct(page, code) {
  const t = page.langs[code];
  const c = CHROME[code];
  const lang = byCode[code];
  const name = page.name;
  const url = ORIGIN + urlPath(code, page.key);
  const available = LANGS.filter((l) => exists(l.code, page.key));
  const tr = (html) => linkify(html.replace(/^@note$/, t.note), code);

  // ---- structured data ----
  const addr = code === "ja" ? ADDRESS.ja : ADDRESS.other;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${ORIGIN}/#org`,
        name: "Studio Obara",
        alternateName: ["Studio M.Obara Architecture", "M.Obara"],
        url: `${ORIGIN}/`,
        email: "studiomobara@gmail.com",
        address: { "@type": "PostalAddress", ...addr },
        sameAs: [
          "https://note.com/makobara/",
          "https://apps.microsoft.com/search/publisher?name=M.Obara",
          "https://www.vector.co.jp/vpack/browse/person/an037452.html",
          "https://makobara.booth.pm/",
        ],
      },
      {
        "@type": "SoftwareApplication",
        name,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows 10, Windows 11",
        inLanguage: code,
        description: t.desc,
        url,
        image: `${ORIGIN}/assets/icons/${page.icon}`,
        author: { "@id": `${ORIGIN}/#org` },
        publisher: { "@id": `${ORIGIN}/#org` },
        installUrl: `https://apps.microsoft.com/detail/${page.storeId}`,
        featureList: t.features.map((f) => f.h),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          // Home pages exist only in ja/en for now; href() falls back to the existing home.
          { "@type": "ListItem", position: 1, name: "Studio Obara", item: ORIGIN + href(code, "") },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a === "@note" ? t.note : f.a) },
        })),
      },
    ],
  };

  // ---- head: hreflang for every available language + x-default ----
  const alternates = available
    .map((l) => `  <link rel="alternate" hreflang="${l.code}" href="${ORIGIN + urlPath(l.code, page.key)}"/>`)
    .join("\n");
  const ogAlt = available
    .filter((l) => l.code !== code)
    .map((l) => `  <meta property="og:locale:alternate" content="${l.og}"/>`)
    .join("\n");

  // ---- language switcher (details/summary: works without JS, links are crawlable) ----
  const langItems = available
    .map((l) => {
      const cur = l.code === code ? ' aria-current="true"' : "";
      return `       <li><a href="${urlPath(l.code, page.key)}" lang="${l.code}" hreflang="${l.code}"${cur}>${esc(l.name)}</a></li>`;
    })
    .join("\n");

  const features = t.features
    .map(
      (f, i) => `      <li${f.hl ? ' class="feature-highlight"' : ""}>
       <span class="feature-index">${String(i + 1).padStart(2, "0")}</span>
       <h3>${esc(f.h)}</h3>
       <p>${linkify(f.p, code)}</p>
      </li>`
    )
    .join("\n");

  const shots = page.shots
    .map((s, i) => {
      const size = s.w ? ` height="${s.h}" width="${s.w}"` : "";
      return `      <figure class="shot-card${i === 0 ? " shot-primary" : ""}">
       <img alt="${esc(t.shots[i].alt)}"${size} loading="lazy" src="/assets/screenshots/${s.src}"/>
       <figcaption>${esc(t.shots[i].cap)}</figcaption>
      </figure>`;
    })
    .join("\n");

  const faq = t.faq
    .map((f) => `      <li>
       <h3>${esc(f.q)}</h3>
       <p>${tr(f.a)}</p>
      </li>`)
    .join("\n");

  const related = t.related.map((r) => `      <li>${linkify(r, code)}</li>`).join("\n");

  const home = href(code, "");
  const storeUrl = `https://apps.microsoft.com/detail/${page.storeId}`;

  return `<!DOCTYPE html>
<html lang="${code}">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width, initial-scale=1" name="viewport"/>
  <meta content="#f5f6f8" name="theme-color"/>
  <meta content="${esc(t.desc)}" name="description"/>
  <title>${esc(t.title)}</title>
  <link rel="canonical" href="${url}"/>
${alternates}
  <link rel="alternate" hreflang="x-default" href="${ORIGIN + urlPath("ja", page.key)}"/>
  <meta property="og:site_name" content="Studio Obara"/>
  <meta property="og:locale" content="${lang.og}"/>
${ogAlt}
  <meta property="og:type" content="website"/>
  <meta property="og:title" content="${esc(t.title)}"/>
  <meta property="og:description" content="${esc(t.desc)}"/>
  <meta property="og:url" content="${url}"/>
  <meta property="og:image" content="${ORIGIN}/assets/icons/${page.icon}"/>
  <meta name="twitter:card" content="summary"/>
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
  <link href="/styles.css" rel="stylesheet"/>
 </head>
 <body>
  <header class="top">
   <div class="container top-inner">
    <a aria-label="${esc(c.brandAria)}" class="brand" href="${home}">
     <strong>STUDIO OBARA</strong>
     <small>${c.brandSub}</small>
    </a>
    <nav aria-label="${esc(c.nav)}">
     <a href="${home}#apps">${esc(c.apps)}</a>
     <a href="${href(code, "guides/")}">${esc(c.guides)}</a>
     <div class="lang-switch">
      <details>
       <summary aria-label="${esc(c.language)}: ${esc(lang.name)}">${GLOBE}<span lang="${code}">${esc(lang.name)}</span></summary>
       <ul class="lang-menu" aria-label="${esc(c.language)}">
${langItems}
       </ul>
      </details>
     </div>
    </nav>
   </div>
  </header>
  <main>
   <div class="container">
    <a class="back-link" href="${home}#apps">&larr; ${esc(c.back)}</a>
   </div>
   <section class="detail-hero">
    <div class="container detail-grid">
     <div class="detail-left">
      <div class="detail-name">
       <span class="detail-icon">
        <img alt="${esc(c.iconAlt(name))}" height="88" loading="lazy" src="/assets/icons/${page.icon}" width="88"/>
       </span>
       <span class="detail-category">${esc(t.category)} <span class="os-badge os-badge-detail">Windows 10 / 11</span></span>
      </div>
      <h1>${name}</h1>
      <h2>${esc(t.tagline)}</h2>
      <p class="detail-lead">${esc(t.lead)}</p>
      <div class="detail-buttons">
       <a class="button primary" href="${storeUrl}" rel="noopener noreferrer" target="_blank">${esc(c.store)} &nearrow;</a>
       <a class="quiet-link" href="#features">${esc(c.features)} &darr;</a>
      </div>
      <p class="detail-note">${esc(t.note)}</p>
     </div>
     <div class="detail-art">
      <figure class="detail-preview">
       <img alt="${esc(t.heroAlt)}" loading="eager" src="/assets/screenshots/${page.hero.src}"/>
       <figcaption>${esc(t.heroCap)}</figcaption>
      </figure>
     </div>
    </div>
   </section>
   <section class="features-section" id="features">
    <div class="container">
     <div class="section-kicker">WHAT IT DOES</div>
     <h2>${esc(c.featuresH2(name))}</h2>
     <p class="features-intro">${esc(t.featuresIntro)}</p>
     <ul class="feature-list rich-features">
${features}
     </ul>
    </div>
   </section>
   <section class="screenshot-section">
    <div class="container">
     <div class="section-kicker">PRODUCT PREVIEW</div>
     <h2>${esc(c.shots)}</h2>
     <div class="shot-grid two-up">
${shots}
     </div>
    </div>
   </section>
   <section class="features-section" id="faq" aria-labelledby="faq-title">
    <div class="container">
     <div class="section-kicker">FAQ</div>
     <h2 id="faq-title">${esc(c.faq)}</h2>
     <ul class="feature-list rich-features">
${faq}
     </ul>
    </div>
    <div class="container related-block">
     <div class="section-kicker">RELATED</div>
     <h2>${esc(c.related)}</h2>
     <ul class="use-list">
${related}
     </ul>
    </div>
   </section>
   <section class="end-section">
    <div class="container end-panel">
     <div>
      <h2>${esc(c.endTitle(name))}</h2>
      <p>${esc(c.endText)}</p>
     </div>
     <a class="button primary" href="${storeUrl}" rel="noopener noreferrer" target="_blank">${esc(c.store)} &nearrow;</a>
    </div>
   </section>
  </main>
  <footer class="footer">
   <div class="container footer-row">
    <div>
     <strong>STUDIO OBARA</strong>
     <p>Independent software by M.Obara</p>
    </div>
    <div class="footer-links">
     <a href="${home}">${esc(c.home)}</a>
     <a href="https://apps.microsoft.com/search/publisher?name=M.Obara" rel="noopener noreferrer" target="_blank">Microsoft Store</a>
     <a href="https://www.vector.co.jp/vpack/browse/person/an037452.html" rel="noopener noreferrer" target="_blank">Vector</a>
     <a href="https://makobara.booth.pm/" rel="noopener noreferrer" target="_blank">BOOTH</a>
     <a href="/privacy/${page.key}/" hreflang="en">${esc(c.privacy)}</a>
     <a href="mailto:studiomobara@gmail.com">${esc(c.contact)}</a>
    </div>
   </div>
   <div class="container copyright">&copy; 2026 Studio Obara &middot; M.Obara</div>
  </footer>
  <script src="/lang-switch.js" defer></script>
 </body>
</html>
`;
}

// ---------- write pages ----------
const written = [];
for (const page of Object.values(pages)) {
  for (const l of LANGS) {
    if (!page.langs[l.code]) {
      throw new Error(`${page.key}: missing copy for ${l.code}`);
    }
    const file = outFile(l.code, page.key);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, renderProduct(page, l.code), "utf8");
    written.push(path.relative(ROOT, file));
  }
}

// ---------- sitemap ----------
const today = new Date().toISOString().slice(0, 10);
const generatedKeys = Object.keys(pages);
const isGeneratedLoc = (loc) =>
  generatedKeys.some((k) => LANGS.some((l) => loc === ORIGIN + urlPath(l.code, k)));

// sitemap.xml: rewrite entries for generated pages, adding xhtml:link alternates
let xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
if (!xml.includes('xmlns:xhtml')) {
  xml = xml.replace(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
  );
}
xml = xml.replace(/[ \t]*<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>\r?\n/g, (m, loc) => (isGeneratedLoc(loc) ? "" : m));
const entries = [];
for (const page of Object.values(pages)) {
  const alts = LANGS.map(
    (l) => `      <xhtml:link rel="alternate" hreflang="${l.code}" href="${ORIGIN + urlPath(l.code, page.key)}"/>`
  ).join("\n");
  const xd = `      <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN + urlPath("ja", page.key)}"/>`;
  for (const l of LANGS) {
    entries.push(`  <url>\n    <loc>${ORIGIN + urlPath(l.code, page.key)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n${xd}\n  </url>`);
  }
}
xml = xml.replace("</urlset>", entries.join("\n") + "\n</urlset>");
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");

// sitemap.txt: ensure every generated URL is listed once
let txt = fs.readFileSync(path.join(ROOT, "sitemap.txt"), "utf8").replace(/\r\n/g, "\n").split("\n").filter(Boolean);
const have = new Set(txt);
for (const page of Object.values(pages)) {
  for (const l of LANGS) {
    const u = ORIGIN + urlPath(l.code, page.key);
    if (!have.has(u)) txt.push(u);
  }
}
fs.writeFileSync(path.join(ROOT, "sitemap.txt"), txt.join("\n") + "\n", "utf8");

console.log(`Generated ${written.length} pages:`);
for (const w of written) console.log("  " + w.replace(/\\/g, "/"));
