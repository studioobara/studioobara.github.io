/* Pick locale from saved preference or browser language (client-side only; no cookies).
   Japanese canonical URLs (no prefix) are treated as “pick a language”; /en/, /de/, … are explicit. */
(function () {
  var KEY = "studioobara.lang";
  var PREFIXES = [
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
  var CODES = ["ja"].concat(PREFIXES.map(function (p) {
    return p.code;
  }));

  function skip(pathname) {
    if (pathname.indexOf("/privacy") === 0) return true;
    if (pathname.indexOf("/docs") === 0) return true;
    return false;
  }

  function parsePath(pathname) {
    var path = pathname.replace(/\/index\.html$/i, "").replace(/\.html$/i, "");
    if (/\/index\.html$/i.test(pathname) && path !== "/" && path.charAt(path.length - 1) !== "/") {
      path += "/";
    }
    if (!path) path = "/";
    for (var i = 0; i < PREFIXES.length; i++) {
      var p = PREFIXES[i];
      var lead = "/" + p.prefix;
      if (path === lead || path.indexOf(lead + "/") === 0) {
        var rest = path.slice(lead.length) || "/";
        return { code: p.code, rest: rest };
      }
    }
    return { code: "ja", rest: path };
  }

  function prefixFor(code) {
    for (var i = 0; i < PREFIXES.length; i++) {
      if (PREFIXES[i].code === code) return PREFIXES[i].prefix;
    }
    return "";
  }

  function toPath(code, rest) {
    if (rest !== "/" && rest.charAt(rest.length - 1) !== "/") {
      /* keep path as-is */
    }
    if (code === "ja") return rest === "/" ? "/" : rest;
    var pre = prefixFor(code);
    if (rest === "/") return "/" + pre + "/";
    return "/" + pre + rest;
  }

  function normalizeStored(code) {
    if (!code || CODES.indexOf(code) === -1) return null;
    return code;
  }

  function isCrawler() {
    var ua = (navigator.userAgent || "").toLowerCase();
    if (typeof navigator.webdriver === "boolean" && navigator.webdriver) return true;
    return /googlebot|google-inspectiontool|googleother|google-extended|adsbot-google|mediapartners-google|storebot-google|bingbot|applebot|duckduckbot|yandex|baiduspider|slurp|facebot|facebookexternalhit|twitterbot|linkedinbot|discordbot|semrushbot|ahrefsbot|bytespider|gptbot|chatgpt-user|claudebot|anthropic-ai|petalbot|ia_archiver/.test(
      ua
    );
  }

  function detectBrowser() {
    var list =
      (typeof navigator !== "undefined" && navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"]);
    for (var i = 0; i < list.length; i++) {
      var raw = String(list[i]).toLowerCase();
      if (raw.indexOf("pt-br") === 0 || raw === "pt-br") return "pt-BR";
      if (raw.indexOf("pt") === 0) return "pt-BR";
      if (raw.indexOf("zh-hans") === 0 || raw === "zh-cn" || raw === "zh-sg") return "zh-Hans";
      if (raw.indexOf("zh-hant") === 0 || raw === "zh-tw" || raw === "zh-hk" || raw === "zh-mo") return "zh-Hant";
      if (raw.indexOf("zh") === 0) return "zh-Hans";
      var primary = raw.split("-")[0];
      if (primary === "ja") return "ja";
      if (primary === "en") return "en";
      if (primary === "ko") return "ko";
      if (primary === "fr") return "fr";
      if (primary === "de") return "de";
      if (primary === "it") return "it";
      if (primary === "es") return "es";
      if (primary === "pl") return "pl";
    }
    return "en";
  }

  function readStore() {
    try {
      return normalizeStored(localStorage.getItem(KEY));
    } catch (e) {
      return null;
    }
  }

  function writeStore(code) {
    try {
      localStorage.setItem(KEY, code);
    } catch (e) {}
  }

  if (typeof window === "undefined" || window !== window.top) return;

  var pathname = window.location.pathname;
  if (skip(pathname)) return;

  var current = parsePath(pathname);
  var stored = readStore();

  if (!stored && current.code !== "ja") {
    writeStore(current.code);
    return;
  }

  var target = stored;
  if (!target) {
    if (current.code !== "ja") return;
    /* Google renders with en-US; auto-redirect from /slug to /en/slug hides JA URLs from indexing. */
    if (isCrawler()) return;
    target = detectBrowser();
  }

  if (target === current.code) return;

  var dest = toPath(target, current.rest);
  var next = dest + window.location.search + window.location.hash;
  if (next === window.location.pathname + window.location.search + window.location.hash) return;
  window.location.replace(next);
})();