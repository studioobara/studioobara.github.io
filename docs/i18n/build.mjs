// Generates every page of the site in all 11 languages from three templates + per-language copy.
//
//   node docs/i18n/build.mjs
//
// Output:  /<slug>.html (ja)   /en/<slug>.html   /ko/…  /zh-hans/…  /zh-hant/…  /fr/…  /de/…  /it/…  /es/…  /pt-br/…  /pl/…
// Also rewrites sitemap.xml for the generated pages (with hreflang alternates).
//
// Page types (see docs/i18n/README.md):
//   product  pages/<slug>.mjs            product detail page (type omitted = product)
//   guide    pages/guides-*.mjs          type: "guide"
//   home     pages/home.mjs              type: "home"
// To add UI text: edit chrome.mjs.  Layout/markup lives in this file only.

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LANGS, ORIGIN } from "./languages.mjs";
import { CHROME, ADDRESS } from "./chrome.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PAGES_DIR = path.join(import.meta.dirname, "pages");
const byCode = Object.fromEntries(LANGS.map((l) => [l.code, l]));
const APP_NAMES = {
  memopalette: "MemoPalette", cursorbeacon: "CursorBeacon", vireluno: "Vireluno", deskharbor: "DeskHarbor",
  lazyswitch: "LazySwitch", focusaura: "FocusAura", nightveil: "NightVeil", iconblind: "IconBlind",
  setora: "Setora",
};

// ---------- load page data ----------
const pages = {}; // keyed by URL key: "" | "guides/" | "guides/desktop" | "focusaura" …
for (const f of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = await import(pathToFileURL(path.join(PAGES_DIR, f)).href);
  const p = mod.default;
  p.file = f;
  // Additional languages live in translations/<lang>/<same file name> (default export = that language's copy).
  for (const l of LANGS) {
    const tf = path.join(import.meta.dirname, "translations", l.code, f);
    if (!p.langs[l.code] && fs.existsSync(tf)) p.langs[l.code] = (await import(pathToFileURL(tf).href)).default;
  }
  pages[p.key] = p;
}
const pageList = [
  ...["", "memopalette", "cursorbeacon", "vireluno", "deskharbor", "lazyswitch", "focusaura", "nightveil", "iconblind", "setora",
    "guides/", "guides/find-cursor", "guides/active-window", "guides/desktop", "guides/screenshot", "guides/android-screenshot", "guides/hot-corner", "guides/nightveil"]
    .filter((k) => pages[k]).map((k) => pages[k]),
];
for (const k of Object.keys(pages)) if (!pageList.includes(pages[k])) pageList.push(pages[k]);

// ---------- helpers ----------
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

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
  const name = key === "" ? "index" : key.endsWith("/") ? key + "index" : key;
  return path.join(ROOT, ...(p ? [p] : []), `${name}.html`);
};

/** GitHub Pages: /foo/ needs foo/index.html (flat foo.html is not enough). */
function mirrorTrailingSlash(file) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (file === path.join(ROOT, "404.html")) return;
  if (!rel.endsWith(".html")) return;
  if (path.basename(rel) === "index.html") return;
  const withoutExt = rel.slice(0, -5);
  const dir = path.join(ROOT, withoutExt);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(file, path.join(dir, "index.html"));
}

/** <a href="@slug#hash"> → localized href (adds hreflang="en" when it falls back to English). */
const linkify = (html, code) =>
  html.replace(/<a href="@([^"#]*)(#[^"]*)?">/g, (_, key, hash = "") => {
    const ok = exists(code, key);
    return `<a href="${urlPath(ok ? code : "en", key)}${hash}"${!ok && code !== "en" ? ' hreflang="en"' : ""}>`;
  });

const GLOBE =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>';
const ARROW = "&nearrow;";

// ---------- shared fragments ----------
function orgNode(code) {
  return {
    "@type": "Organization",
    "@id": `${ORIGIN}/#org`,
    name: "Studio Obara",
    alternateName: ["Studio M.Obara Architecture", "M.Obara"],
    url: `${ORIGIN}/`,
    email: "studiomobara@gmail.com",
    address: { "@type": "PostalAddress", ...(code === "ja" ? ADDRESS.ja : ADDRESS.other) },
    sameAs: [
      "https://note.com/makobara/",
      "https://apps.microsoft.com/search/publisher?name=M.Obara",
      "https://www.vector.co.jp/vpack/browse/person/an037452.html",
      "https://makobara.booth.pm/",
    ],
  };
}
const rowCatalogItems = (cat) => cat.groups.flatMap((g) => g.items);

const rowsCatalogSection = (t) => {
  const cat = t.rowsCatalog;
  if (!cat) return "";
  let n = 0;
  const groups = cat.groups
    .map(
      (g) => `     <div class="settings-catalog-group">
      <h3>${esc(g.h)}</h3>
      <ul class="feature-list rich-features settings-rows">
${g.items
  .map((item) => {
    n += 1;
    return `      <li>
       <span class="feature-index">${String(n).padStart(2, "0")}</span>
       <h4>${esc(item.h)}</h4>
       <p>${esc(item.body ?? item.p)}</p>
      </li>`;
  })
  .join("\n")}
      </ul>
     </div>`
    )
    .join("\n");
  return `
   <section class="features-section settings-catalog-section" id="settings-list" aria-labelledby="settings-list-title">
    <div class="container">
     <div class="section-kicker">${esc(cat.kicker)}</div>
     <h2 id="settings-list-title">${esc(cat.h)}</h2>
     <p class="features-intro">${esc(cat.intro)}</p>
${groups}
    </div>
   </section>`;
};

const faqNode = (faq, note) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plain(f.a === "@note" ? note : f.a) },
  })),
});

const featureItems = (features, code) =>
  features
    .map((f, i) => `      <li${f.hl ? ' class="feature-highlight"' : ""}>
       <span class="feature-index">${String(i + 1).padStart(2, "0")}</span>
       <h3>${esc(f.h)}</h3>
       <p>${linkify(f.p, code)}</p>
      </li>`)
    .join("\n");

const faqListHtml = (faq, code, note) =>
  faq
    .map((f) => `      <li>
       <h3>${esc(f.q)}</h3>
       <p>${linkify(f.a === "@note" ? note : f.a, code)}</p>
      </li>`)
    .join("\n");

function head(page, code, { title, desc, ld, image, extraHead = "" }) {
  const lang = byCode[code];
  const url = ORIGIN + urlPath(code, page.key);
  const available = LANGS.filter((l) => exists(l.code, page.key));
  const alternates = available
    .map((l) => `  <link rel="alternate" hreflang="${l.code}" href="${ORIGIN + urlPath(l.code, page.key)}"/>`)
    .join("\n");
  const ogAlt = available
    .filter((l) => l.code !== code)
    .map((l) => `  <meta property="og:locale:alternate" content="${l.og}"/>`)
    .join("\n");
  return `<head>
  <meta charset="utf-8"/>
  <meta content="width=device-width, initial-scale=1" name="viewport"/>
  <meta content="#f5f6f8" name="theme-color"/>
  <meta content="${esc(desc)}" name="description"/>
  <title>${esc(title)}</title>
  <link rel="canonical" href="${url}"/>
${alternates}
  <link rel="alternate" hreflang="x-default" href="${ORIGIN + urlPath("ja", page.key)}"/>
  <meta property="og:site_name" content="Studio Obara"/>
  <meta property="og:locale" content="${lang.og}"/>
${ogAlt}
  <meta property="og:type" content="website"/>
  <meta property="og:title" content="${esc(title)}"/>
  <meta property="og:description" content="${esc(desc)}"/>
  <meta property="og:url" content="${url}"/>
  <meta property="og:image" content="${ORIGIN}${image}"/>
  <meta name="twitter:card" content="summary"/>
  <script type="application/ld+json">
${JSON.stringify({ "@context": "https://schema.org", "@graph": ld }, null, 2)}
  </script>
  <link href="/styles.css" rel="stylesheet"/>${extraHead}
 </head>`;
}

function header(page, code) {
  const c = CHROME[code];
  const lang = byCode[code];
  const available = LANGS.filter((l) => exists(l.code, page.key));
  const home = href(code, "");
  const items = available
    .map((l) => {
      const cur = l.code === code ? ' aria-current="true"' : "";
      return `       <li><a href="${urlPath(l.code, page.key)}" lang="${l.code}" hreflang="${l.code}"${cur}>${esc(l.name)}</a></li>`;
    })
    .join("\n");
  return `<header class="top">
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
${items}
       </ul>
      </details>
     </div>
    </nav>
   </div>
  </header>`;
}

function footer(code, { privacyKey, isHome, disclaimer } = {}) {
  const c = CHROME[code];
  const first = isHome
    ? `<a href="#top">TOP &uarr;</a>`
    : `<a href="${href(code, "")}">${esc(c.home)}</a>`;
  const privacy = privacyKey ? `\n     <a href="/privacy/${privacyKey}" hreflang="en">${esc(c.privacy)}</a>` : "";
  const dis = disclaimer
    ? `\n    <p style="margin: 6px 0 0; font-size: 10px; line-height: 1.8; color: #9da6af;">${esc(disclaimer)}</p>\n   `
    : "";
  return `<footer class="footer">
   <div class="container footer-row">
    <div>
     <strong>STUDIO OBARA</strong>
     <p>Independent software by M.Obara</p>
    </div>
    <div class="footer-links">
     ${first}
     <a href="https://apps.microsoft.com/search/publisher?name=M.Obara" rel="noopener noreferrer" target="_blank">Microsoft Store</a>
     <a href="https://www.vector.co.jp/vpack/browse/person/an037452.html" rel="noopener noreferrer" target="_blank">Vector</a>
     <a href="https://makobara.booth.pm/" rel="noopener noreferrer" target="_blank">BOOTH</a>${privacy}
     <a href="mailto:studiomobara@gmail.com">${esc(c.contact)}</a>
    </div>
   </div>
   <div class="container copyright">&copy; 2026 Studio Obara &middot; M.Obara${dis}</div>
  </footer>`;
}

function page(pageObj, code, body, headInfo, { bodyId, htmlExtra } = {}) {
  return `<!DOCTYPE html>
<html lang="${code}">
 ${head(pageObj, code, headInfo)}
 <body${bodyId ? ` id="${bodyId}"` : ""}>
  ${header(pageObj, code)}
  <main>
${body}
  </main>
  ${footer(code, htmlExtra)}
  <script src="/locale-pref.js" defer></script>
  <script src="/lang-switch.js" defer></script>
 </body>
</html>
`;
}

const faqSection = (t, c, code, { relatedHtml = "" } = {}) => {
  const items = t.faq
    .map((f) => `      <li>
       <h3>${esc(f.q)}</h3>
       <p>${linkify(f.a === "@note" ? t.note : f.a, code)}</p>
      </li>`)
    .join("\n");
  return `   <section class="features-section" id="faq" aria-labelledby="faq-title">
    <div class="container">
     <div class="section-kicker">FAQ</div>
     <h2 id="faq-title">${esc(c.faq)}</h2>
     <ul class="feature-list rich-features">
${items}
     </ul>
    </div>${relatedHtml}
   </section>`;
};

const figure = (src, s, { primary = false, size, mediaBox = false, mediaClass = "" } = {}) => {
  const dim = size?.w ? ` height="${size.h}" width="${size.w}"` : "";
  const img = `       <img alt="${esc(s.alt)}"${dim} loading="lazy" src="/assets/screenshots/${src}"/>`;
  const mediaCls = mediaClass ? ` shot-media-${mediaClass}` : "";
  const visual = mediaBox ? `       <div class="shot-media${mediaCls}">\n${img}\n       </div>` : img;
  return `      <figure class="shot-card${primary ? " shot-primary" : ""}">
${visual}
       <figcaption>${esc(s.cap)}</figcaption>
      </figure>`;
};

/** Android: one row; portrait / landscape slots (see androidShots[].layout). */
const androidShotsSection = (p, t) => {
  const shots = p.androidShots;
  const labels = t.android.shots;
  if (!shots?.length || !labels?.length) return "";
  const card = (s, i, opts = {}) =>
    figure(s.src, labels[i], {
      primary: i === 0,
      size: s,
      mediaBox: true,
      mediaClass: s.layout === "landscape" ? "landscape" : "portrait",
      ...opts,
    });
  let html = `     <h3 class="platform-shots-title">${esc(t.android.shotsHeading)}</h3>\n`;
  if (shots.length === 1) {
    html += `     <div class="platform-shots-android platform-shots-android-single">\n${card(shots[0], 0)}\n     </div>`;
    return html;
  }
  html += `     <div class="platform-shots-android">\n${shots.map((s, i) => card(s, i)).join("\n")}\n     </div>`;
  return html;
};

// ---------- product page ----------
function renderProduct(p, code) {
  const t = p.langs[code];
  const c = CHROME[code];
  const name = p.name;
  const url = ORIGIN + urlPath(code, p.key);
  const booth = p.storeKind === "booth";
  const storeUrl = p.storeUrl || `https://apps.microsoft.com/detail/${p.storeId}`;
  const storeLabel = booth ? c.booth : c.store;

  const multi = Boolean(t.android);
  const androidFaqSet = multi ? new Set(t.android.faq) : null;
  const allFaq = multi ? [...t.faq, ...t.android.faq] : t.faq;
  const faqAnswer = (f) => {
    if (f.a === "@note") return androidFaqSet?.has(f) ? t.android.note : t.note;
    return f.a;
  };
  const ld = [
    orgNode(code),
    {
      "@type": "SoftwareApplication",
      name,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Windows 10, Windows 11",
      inLanguage: code,
      description: t.desc,
      url: multi ? `${url}#windows` : url,
      image: `${ORIGIN}/assets/icons/${p.icon}`,
      author: { "@id": `${ORIGIN}/#org` },
      publisher: { "@id": `${ORIGIN}/#org` },
      installUrl: storeUrl,
      featureList: [
        ...t.features.map((f) => f.h),
        ...(t.rowsCatalog ? rowCatalogItems(t.rowsCatalog).map((i) => i.h) : []),
      ],
    },
    ...(multi
      ? [
          {
            "@type": "SoftwareApplication",
            name: `${name} (Android)`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Android 10+",
            inLanguage: code,
            description: t.android.lead,
            url: `${url}#android`,
            image: `${ORIGIN}/assets/icons/${p.icon}`,
            author: { "@id": `${ORIGIN}/#org` },
            publisher: { "@id": `${ORIGIN}/#org` },
            ...(p.androidBetaUrl ? { installUrl: p.androidBetaUrl } : {}),
            featureList: t.android.features.map((f) => f.h),
          },
        ]
      : []),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Studio Obara", item: ORIGIN + href(code, "") },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
    faqNode(
      allFaq.map((f) => ({ q: f.q, a: faqAnswer(f) })),
      ""
    ),
    ...(t.rowsCatalog
      ? [
          {
            "@type": "ItemList",
            name: t.rowsCatalog.h,
            numberOfItems: rowCatalogItems(t.rowsCatalog).length,
            itemListElement: rowCatalogItems(t.rowsCatalog).map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.h,
            })),
          },
        ]
      : []),
  ];

  const concept = t.concept
    ? `
   <section class="memo-concept" aria-labelledby="concept-title">
    <div class="container">
     <div class="section-kicker">${p.conceptKicker || "OUR CONCEPT"}</div>
     <h2 id="concept-title">${esc(t.concept.h)}</h2>
     <div class="memo-concept-grid">
${t.concept.cards
  .map((card) => `      <article class="memo-concept-card">
       <h3>${esc(card.h)}</h3>
${card.p.map((x) => `       <p>${linkify(x, code)}</p>`).join("\n")}
      </article>`)
  .join("\n")}
     </div>
    </div>
   </section>`
    : "";

  const features = featureItems(t.features, code);

  const androidStatus = !multi
    ? ""
    : p.androidBetaUrl
      ? `<a class="button platform-outline" href="${esc(p.androidBetaUrl)}" rel="noopener noreferrer" target="_blank">${esc(t.android.status)} ${ARROW}</a>`
      : `<span class="button platform-soon">${esc(t.android.status)}</span>`;

  const androidSection = multi
    ? `
   <section class="features-section platform-section" id="android" aria-labelledby="android-title">
    <div class="container">
     <div class="section-kicker">ANDROID</div>
     <h2 id="android-title">${esc(t.android.heading)}</h2>
     <p class="platform-status">${androidStatus}</p>
     <p class="features-intro">${esc(t.android.lead)}</p>
     ${t.android.featuresIntro ? `<p class="features-intro">${esc(t.android.featuresIntro)}</p>` : ""}
     <ul class="feature-list rich-features">
${featureItems(t.android.features, code)}
     </ul>
     <p class="platform-note">${esc(t.android.note)}</p>
     ${t.android.privacyLine ? `<p class="platform-privacy">${linkify(t.android.privacyLine, code)}</p>` : ""}
${androidShotsSection(p, t)}
     <h3 class="platform-faq-title" id="faq-android-title">${esc(t.android.faqHeading)}</h3>
     <ul class="feature-list rich-features">
${faqListHtml(t.android.faq, code, t.android.note)}
     </ul>
    </div>
   </section>`
    : "";

  const shots = p.shots.map((s, i) => figure(s.src, t.shots[i], { primary: i === 0, size: s })).join("\n");
  const gallery = p.gallery
    ? `
     <div class="supplementary-gallery">
      <h3>${esc(t.gallery.h)}</h3>
      <div class="shot-grid extra-shots">
${p.gallery.map((s, i) => figure(s.src, t.gallery.shots[i])).join("\n")}
      </div>
     </div>`
    : "";

  const related = t.related
    ? `
    <div class="container related-block">
     <div class="section-kicker">RELATED</div>
     <h2>${esc(c.related)}</h2>
     <ul class="use-list">
${t.related.map((r) => `      <li>${linkify(r, code)}</li>`).join("\n")}
     </ul>
    </div>`
    : "";

  const body = `   <div class="container">
    <a class="back-link" href="${href(code, "")}#apps">&larr; ${esc(c.back)}</a>
   </div>
   <section class="detail-hero">
    <div class="container detail-grid">
     <div class="detail-left">
      <div class="detail-name">
       <span class="detail-icon">
        <img alt="${esc(c.iconAlt(name))}" height="88" loading="lazy" src="/assets/icons/${p.icon}" width="88"/>
       </span>
       <span class="detail-category">${esc(t.category)}${
         multi
           ? ` <span class="os-badge os-badge-detail">Windows 10 / 11</span><span class="os-badge os-badge-detail">Android 10+</span>`
           : ` <span class="os-badge os-badge-detail">Windows 10 / 11</span>`
       }</span>
      </div>
      <h1>${name}</h1>
      <h2>${esc(t.tagline)}</h2>
      <p class="detail-lead">${esc(t.lead)}</p>
      ${multi ? `<p class="platform-note hero-platform-note">${esc(t.heroNote)}</p>` : ""}
      <div class="detail-buttons">
       <a class="button primary" href="${storeUrl}" rel="noopener noreferrer" target="_blank">${esc(storeLabel)} ${ARROW}</a>
       ${
         multi
           ? `<a class="button platform-outline" href="#android">${esc(t.android.jumpLabel)} &darr;</a>`
           : p.altLink
             ? `<a class="quiet-link" href="${p.altLink}" rel="noopener noreferrer" target="_blank">${esc(c.vector)} ${ARROW}</a>`
             : `<a class="quiet-link" href="#${multi ? "windows" : "features"}">${esc(c.features)} &darr;</a>`
       }
      </div>
      ${
        multi
          ? `<nav class="platform-jump" aria-label="${esc(c.platformNavAria)}">
       <a href="#windows">${esc(c.platformWindows)}</a>
       <a href="#android">${esc(c.platformAndroid)}</a>
      </nav>`
          : ""
      }
      ${multi ? "" : `<p class="detail-note">${esc(t.note)}</p>`}
     </div>
     <div class="detail-art">
      <figure class="detail-preview">
       <img alt="${esc(t.heroAlt)}" loading="eager" src="/assets/screenshots/${p.hero.src}"/>
       <figcaption>${esc(t.heroCap)}</figcaption>
      </figure>
     </div>
    </div>
   </section>${concept}
   <section class="features-section" id="${multi ? "windows" : "features"}"${multi ? ' aria-labelledby="windows-title"' : ""}>
    <div class="container">
     <div class="section-kicker">${multi ? "WINDOWS" : "WHAT IT DOES"}</div>
     <h2 id="${multi ? "windows-title" : "features-title"}">${multi ? esc(t.windowsHeading) : esc(c.featuresH2(name))}</h2>
     <p class="features-intro">${esc(t.featuresIntro)}</p>
     <ul class="feature-list rich-features">
${features}
     </ul>
     ${multi ? `<p class="platform-note">${esc(t.note)}</p>` : ""}
    </div>
   </section>${androidSection}${rowsCatalogSection(t)}
   <section class="screenshot-section">
    <div class="container">
     <div class="section-kicker">PRODUCT PREVIEW</div>
     <h2>${esc(c.shots)}</h2>
     <div class="shot-grid two-up">
${shots}
     </div>${gallery}
    </div>
   </section>
${faqSection(t, c, code, { relatedHtml: related })}
   <section class="end-section">
    <div class="container end-panel">
     <div>
      <h2>${esc(c.endTitle(name))}</h2>
      <p>${esc(c.endText)}</p>
     </div>
     <div class="end-buttons">
      <a class="button primary" href="${storeUrl}" rel="noopener noreferrer" target="_blank">${esc(storeLabel)} ${ARROW}</a>
      ${multi ? androidStatus : ""}
     </div>
    </div>
   </section>`;

  return page(p, code, body, { title: t.title, desc: t.desc, ld, image: `/assets/icons/${p.icon}` }, { htmlExtra: { privacyKey: p.key } });
}

// ---------- guide page ----------
function renderGuide(p, code) {
  const t = p.langs[code];
  const c = CHROME[code];
  const url = ORIGIN + urlPath(code, p.key);
  const isIndex = p.key === "guides/";

  const about = (p.about || []).map((n) => ({
    "@type": "SoftwareApplication",
    name: n,
    url: ORIGIN + href(code, n.toLowerCase()),
  }));
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Studio Obara", item: ORIGIN + href(code, "") },
    { "@type": "ListItem", position: 2, name: c.guides, item: ORIGIN + href(code, "guides/") },
  ];
  if (!isIndex) crumbs.push({ "@type": "ListItem", position: 3, name: t.h1, item: url });
  const ld = [
    orgNode(code),
    {
      "@type": "WebPage",
      name: t.h1,
      url,
      description: t.desc,
      inLanguage: code,
      isPartOf: { "@type": "WebSite", name: "Studio Obara", url: ORIGIN + href(code, "") },
      publisher: { "@id": `${ORIGIN}/#org` },
      ...(about.length ? { about } : {}),
    },
    { "@type": "BreadcrumbList", itemListElement: crumbs },
    ...(t.faq ? [faqNode(t.faq, "")] : []),
  ];

  const copy = t.body
    .map((b) => {
      if (typeof b === "string") return `      <p>${linkify(b, code)}</p>`;
      if (b.h2) return `      <h2${b.id ? ` id="${b.id}"` : ""}>${esc(b.h2)}</h2>`;
      if (b.list) return `      <ul class="use-list">\n${b.list.map((x) => `       <li>${linkify(x, code)}</li>`).join("\n")}\n      </ul>`;
      throw new Error(`${p.key}: unknown body item`);
    })
    .join("\n");

  const end = t.end || {};
  const to = end.to ?? "#apps";
  const toIsApp = !to.startsWith("#") && to !== "";
  const endHref = linkify(`<a href="@${to}">`, code).match(/href="([^"]+)"/)[1];
  const endH2 = end.h2 ?? c.toApps;
  const endBtn = end.btn ?? c.viewApps;

  const body = `   <div class="container">
    <a class="back-link" href="${href(code, "")}#apps">&larr; ${esc(c.back)}</a>
   </div>
   <section class="guide-hero">
    <div class="container">
     <div class="section-kicker">GUIDE</div>
     <h1>${esc(t.h1)}</h1>
     <div class="guide-copy">
${copy}
     </div>
    </div>
   </section>${t.faq ? "\n" + faqSection(t, c, code) : ""}
   <section class="end-section">
    <div class="container end-panel">
     <div>
      <h2>${esc(endH2)}</h2>
      <p>${esc(end.p)}</p>
     </div>
     <a class="button primary" href="${endHref}">${esc(endBtn)} ${ARROW}</a>
    </div>
   </section>`;

  return page(p, code, body, { title: t.title, desc: t.desc, ld, image: "/assets/brand/compass-complete.png" });
}

/** Home app cards: short OS labels (detail pages use Windows 10 / 11). */
function homeOsBadges(appKey, c) {
  const prod = pages[appKey];
  const hasAndroid =
    prod && LANGS.some((l) => Boolean(prod.langs[l.code]?.android));
  const win = `<span class="os-badge os-badge-card">${esc(c.platformWindows)}</span>`;
  const and = hasAndroid
    ? `<span class="os-badge os-badge-card">${esc(c.platformAndroid)}</span>`
    : "";
  return `${win}${and}`;
}

// ---------- home page ----------
function renderHome(p, code) {
  const t = p.langs[code];
  const c = CHROME[code];

  const ld = [
    orgNode(code),
    {
      "@type": "ItemList",
      name: `${t.appsH2} | Studio Obara`,
      itemListElement: t.apps.filter((a) => a?.key).map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: APP_NAMES[a.key],
        url: ORIGIN + href(code, a.key),
        item: ORIGIN + href(code, a.key),
      })),
    },
  ];

  const apps = t.apps.filter((a) => a?.key);

  const cards = apps
    .map((a) => `      <a class="app-card${a.key === "vireluno" || a.key === "deskharbor" ? " featured" : ""}" href="${href(code, a.key)}">
       <span class="app-icon"><img alt="${esc(c.iconAlt(APP_NAMES[a.key]))}" height="88" loading="lazy" src="/assets/icons/${a.key}.png" width="88"/></span>
       <div class="app-card-body">
        <div class="app-card-title-row">
         <h3>${APP_NAMES[a.key]}</h3>
         <span aria-hidden="true" class="card-arrow">${ARROW}</span>
        </div>
        <div class="card-platforms">${homeOsBadges(a.key, c)}</div>
        <div class="card-meta">${esc(a.meta)}</div>
        <p>${esc(a.p)}</p>
       </div>
       <span class="card-cta">${esc(c.learnMore)} <span aria-hidden="true">&rarr;</span></span>
      </a>`)
    .join("\n");

  const langList = LANGS.map((l) => `<span>${esc(l.name)}</span>`).join("");

  const body = `   <section class="hero">
    <div class="container hero-grid">
     <div class="hero-copy">
      <div class="hero-eyebrow">INDEPENDENT SOFTWARE STUDIO</div>
      <h1>${t.h1.map(esc).join("<br/>")}</h1>
${t.heroP.map((x) => `      <p>${esc(x)}</p>`).join("\n")}
      <div class="hero-actions">
       <a class="button primary" href="#apps">${esc(t.heroBtn)} <span aria-hidden="true">${ARROW}</span></a>
      </div>
     </div>
     <div class="hero-visual">
      <div class="compass-lockup">
       <img alt="${esc(t.compassAlt)}" class="compass-graphic" height="628" src="/assets/brand/compass-complete.png" width="1015"/>
       <div class="compass-wordmark"><strong>STUDIO OBARA</strong><span>ARCHITECTURE</span></div>
      </div>
     </div>
    </div>
   </section>
   <section class="app-section" id="apps">
    <div class="container">
     <div class="section-heading">
      <div>
       <h2>${esc(t.appsH2)}</h2>
       <p>${esc(t.appsSub)}</p>
      </div>
      <span class="app-count">${apps.length} APPS</span>
     </div>
     <div class="app-grid">
${cards}
     </div>
    </div>
   </section>
   <section class="use-section" id="guides" aria-labelledby="guides-title">
    <div class="container">
     <div class="section-heading">
      <div>
       <h2 id="guides-title">${esc(t.guidesH2)}</h2>
      </div>
     </div>
     <p class="use-lead">${esc(t.guidesLead)}</p>
     <ul class="use-list">
${t.guideLinks.map((x) => `      <li>${linkify(x, code)}</li>`).join("\n")}
     </ul>
    </div>
   </section>
   <section aria-labelledby="languages-title" class="languages-section">
    <div class="container">
     <div class="languages-box">
      <h2 id="languages-title">${esc(t.langH2)}</h2>
      <p>${esc(t.langP)}</p>
      <div class="language-list">${langList}</div>
     </div>
    </div>
   </section>
   <section class="about-section" id="about">
    <div class="container about-grid">
     <div>
      <div class="section-kicker">${esc(t.aboutKicker)}</div>
      <h2>${t.aboutH2.map(esc).join("<br/>")}</h2>
     </div>
     <div class="about-copy">
${t.aboutP.map((x) => `      <p>${x}</p>`).join("\n")}
     </div>
    </div>
   </section>`;

  return page(
    p, code, body,
    {
      title: t.title,
      desc: t.desc,
      ld,
      image: "/assets/brand/compass-complete.png",
      extraHead: code === "ja"
        ? `\n  <meta name="google-site-verification" content="h6aLiFRBMtym4_XNfeTWtNq9zQugJ2jICwFSoDa7eiA" />`
        : "",
    },
    { bodyId: "top", htmlExtra: { isHome: true, disclaimer: t.disclaimer } }
  );
}

const RENDER = { product: renderProduct, guide: renderGuide, home: renderHome };
const typeOf = (p) => p.type || "product";

// ---------- write pages ----------
const written = [];
for (const p of pageList) {
  for (const l of LANGS) {
    if (!p.langs[l.code]) {
      if (process.env.PARTIAL) continue;
      throw new Error(`${p.key || "(home)"}: missing copy for ${l.code}`);
    }
    const descLen = [...String(p.langs[l.code].desc || "")].length;
    if (descLen < 150 || descLen > 160) {
      throw new Error(`${p.key || "(home)"} [${l.code}] meta description is ${descLen} characters; keep it between 150 and 160`);
    }
    const file = outFile(l.code, p.key);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, RENDER[typeOf(p)](p, l.code), "utf8");
    mirrorTrailingSlash(file);
    written.push(path.relative(ROOT, file));
  }
}

// ---------- sitemap ----------
const today = new Date().toISOString().slice(0, 10);
const writtenSet = new Set(written);
const prevLastmod = new Map();
const sitemapPath = path.join(ROOT, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  for (const m of fs.readFileSync(sitemapPath, "utf8").matchAll(
    /<loc>([^<]+)<\/loc>\s*\n\s*<lastmod>([^<]+)<\/lastmod>/g
  )) {
    prevLastmod.set(m[1], m[2]);
  }
}
const lastmodForLoc = (loc, relHtml) => {
  if (relHtml && writtenSet.has(relHtml)) return today;
  return prevLastmod.get(loc) ?? today;
};
const PRIVACY_SLUGS = [
  "deskharbor",
  "lazyswitch",
  "memopalette",
  "vireluno",
  "vireluno-android",
  "cursorbeacon",
  "focusaura",
  "iconblind",
  "nightveil",
  "setora",
];
const entries = [];
const allLocs = [];
for (const slug of PRIVACY_SLUGS) {
  const loc = `${ORIGIN}/privacy/${slug}`;
  allLocs.push(loc);
  entries.push(
    `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmodForLoc(loc)}</lastmod>\n  </url>`
  );
}
for (const p of pageList) {
  for (const l of LANGS) {
    if (!p.langs[l.code]) continue;
    const loc = ORIGIN + urlPath(l.code, p.key);
    const relHtml = path.relative(ROOT, outFile(l.code, p.key)).replace(/\\/g, "/");
    allLocs.push(loc);
    entries.push(
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmodForLoc(loc, relHtml)}</lastmod>\n  </url>`
    );
  }
}
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries.join("\n") +
  "\n</urlset>\n";
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");

for (const slug of PRIVACY_SLUGS) {
  const htmlPath = path.join(ROOT, "privacy", `${slug}.html`);
  const indexPath = path.join(ROOT, "privacy", slug, "index.html");
  if (!fs.existsSync(htmlPath) && fs.existsSync(indexPath)) {
    fs.copyFileSync(indexPath, htmlPath);
  }
  if (fs.existsSync(htmlPath)) mirrorTrailingSlash(htmlPath);
}

/** Alternate paths → canonical lowercase slug (memopal, Store PascalCase). */
const PRIVACY_ALIASES = [
  { alias: "memopal", slug: "memopalette" },
  { alias: "Vireluno-android", slug: "vireluno-android" },
];
function privacyRedirectHtml(slug) {
  const url = `${ORIGIN}/privacy/${slug}`;
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0;url=${url}">
<script>location.replace(${JSON.stringify(url)})<\/script>
<title>Privacy Policy | Studio Obara</title>
</head><body><p><a href="${url}">Privacy policy</a></p></body></html>`;
}
for (const { alias, slug } of PRIVACY_ALIASES) {
  const canon = path.join(ROOT, "privacy", `${slug}.html`);
  if (!fs.existsSync(canon)) continue;
  const redirect = privacyRedirectHtml(slug);
  if (alias.toLowerCase() === slug.toLowerCase() && alias !== slug) {
    continue;
  }
  const aliasFile = path.join(ROOT, "privacy", `${alias}.html`);
  fs.writeFileSync(aliasFile, redirect, "utf8");
  mirrorTrailingSlash(aliasFile);
}

console.log(`Generated ${written.length} pages (${pageList.length} pages x ${LANGS.length} languages).`);

