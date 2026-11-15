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
  var CODES = ["ja"].concat(
    PREFIXES.map(function (p) {
      return p.code;
    })
  );

  var COPY = {
    ja: {
      title: "ページが見つかりません | Studio Obara",
      desc: "お探しのページは見つかりませんでした。Studio Obara トップまたはアプリ一覧からお進みください。",
      brandAria: "Studio Obara トップ",
      nav: "メインナビゲーション",
      titleMain: "お探しのページが見つかりませんでした",
      lead1: "アドレスが変更されたか、削除された可能性があります。",
      lead2: "トップまたはアプリ一覧からお進みください。",
      home: "トップへ",
      apps: "アプリ一覧",
      navApps: "アプリ",
      navGuides: "ガイド",
      navTop: "トップ",
      footerTop: "TOP ↑",
    },
    en: {
      title: "Page not found | Studio Obara",
      desc: "This page could not be found. Continue from the Studio Obara home page or app list.",
      brandAria: "Studio Obara home",
      nav: "Main navigation",
      titleMain: "Page not found",
      lead1: "The address may have changed, or the page may have been removed.",
      lead2: "Continue from the home page or the app list below.",
      home: "Home",
      apps: "All apps",
      navApps: "Apps",
      navGuides: "Guides",
      navTop: "Home",
      footerTop: "TOP ↑",
    },
    ko: {
      title: "페이지를 찾을 수 없습니다 | Studio Obara",
      desc: "요청한 페이지를 찾을 수 없습니다. Studio Obara 홈 또는 앱 목록으로 이동하세요.",
      brandAria: "Studio Obara 홈",
      nav: "메인 메뉴",
      titleMain: "페이지를 찾을 수 없습니다",
      lead1: "주소가 바뀌었거나 삭제되었을 수 있습니다.",
      lead2: "홈 또는 앱 목록에서 계속 진행하세요.",
      home: "홈으로",
      apps: "앱 목록",
      navApps: "앱",
      navGuides: "가이드",
      navTop: "홈",
      footerTop: "TOP ↑",
    },
    "zh-Hans": {
      title: "页面未找到 | Studio Obara",
      desc: "无法找到您要访问的页面。请从 Studio Obara 首页或应用列表继续浏览。",
      brandAria: "Studio Obara 首页",
      nav: "主导航",
      titleMain: "找不到页面",
      lead1: "链接可能已更改，或页面已被删除。",
      lead2: "请从首页或下方的应用列表继续。",
      home: "返回首页",
      apps: "应用列表",
      navApps: "应用",
      navGuides: "指南",
      navTop: "首页",
      footerTop: "TOP ↑",
    },
    "zh-Hant": {
      title: "找不到頁面 | Studio Obara",
      desc: "無法找到您要造訪的頁面。請從 Studio Obara 首頁或應用程式列表繼續瀏覽。",
      brandAria: "Studio Obara 首頁",
      nav: "主導覽",
      titleMain: "找不到頁面",
      lead1: "網址可能已變更，或頁面已被刪除。",
      lead2: "請從首頁或下方的應用程式列表繼續。",
      home: "返回首頁",
      apps: "應用程式列表",
      navApps: "應用程式",
      navGuides: "指南",
      navTop: "首頁",
      footerTop: "TOP ↑",
    },
    fr: {
      title: "Page introuvable | Studio Obara",
      desc: "Cette page est introuvable. Reprenez depuis l’accueil Studio Obara ou la liste des applications.",
      brandAria: "Studio Obara – accueil",
      nav: "Navigation principale",
      titleMain: "Page introuvable",
      lead1: "L’adresse a peut-être changé ou la page a été supprimée.",
      lead2: "Continuez depuis l’accueil ou la liste des applications.",
      home: "Accueil",
      apps: "Toutes les apps",
      navApps: "Applications",
      navGuides: "Guides",
      navTop: "Accueil",
      footerTop: "TOP ↑",
    },
    de: {
      title: "Seite nicht gefunden | Studio Obara",
      desc: "Diese Seite wurde nicht gefunden. Weiter über die Studio-Obara-Startseite oder die App-Liste.",
      brandAria: "Studio Obara Startseite",
      nav: "Hauptnavigation",
      titleMain: "Seite nicht gefunden",
      lead1: "Die Adresse wurde geändert oder die Seite wurde entfernt.",
      lead2: "Weiter über die Startseite oder die App-Liste.",
      home: "Zur Startseite",
      apps: "Alle Apps",
      navApps: "Apps",
      navGuides: "Guides",
      navTop: "Start",
      footerTop: "TOP ↑",
    },
    it: {
      title: "Pagina non trovata | Studio Obara",
      desc: "Impossibile trovare questa pagina. Continua dalla home di Studio Obara o dall’elenco app.",
      brandAria: "Home Studio Obara",
      nav: "Navigazione principale",
      titleMain: "Pagina non trovata",
      lead1: "L’indirizzo potrebbe essere cambiato o la pagina è stata rimossa.",
      lead2: "Continua dalla home o dall’elenco app.",
      home: "Home",
      apps: "Elenco app",
      navApps: "App",
      navGuides: "Guide",
      navTop: "Home",
      footerTop: "TOP ↑",
    },
    es: {
      title: "Página no encontrada | Studio Obara",
      desc: "No se encontró esta página. Continúa desde la página principal de Studio Obara o el listado de apps.",
      brandAria: "Inicio de Studio Obara",
      nav: "Navegación principal",
      titleMain: "Página no encontrada",
      lead1: "La dirección pudo haber cambiado o la página fue eliminada.",
      lead2: "Continúa desde la página principal o el listado de apps.",
      home: "Inicio",
      apps: "Todas las apps",
      navApps: "Apps",
      navGuides: "Guías",
      navTop: "Inicio",
      footerTop: "TOP ↑",
    },
    "pt-BR": {
      title: "Página não encontrada | Studio Obara",
      desc: "Não foi possível encontrar esta página. Continue pela página inicial da Studio Obara ou pela lista de apps.",
      brandAria: "Início Studio Obara",
      nav: "Navegação principal",
      titleMain: "Página não encontrada",
      lead1: "O endereço pode ter mudado ou a página foi removida.",
      lead2: "Continue pela página inicial ou pela lista de apps.",
      home: "Início",
      apps: "Lista de apps",
      navApps: "Apps",
      navGuides: "Guias",
      navTop: "Início",
      footerTop: "TOP ↑",
    },
    pl: {
      title: "Nie znaleziono strony | Studio Obara",
      desc: "Nie znaleziono tej strony. Przejdź na stronę główną Studio Obara lub listę aplikacji.",
      brandAria: "Strona główna Studio Obara",
      nav: "Nawigacja",
      titleMain: "Nie znaleziono strony",
      lead1: "Adres mógł się zmienić lub strona została usunięta.",
      lead2: "Przejdź na stronę główną lub listę aplikacji.",
      home: "Strona główna",
      apps: "Lista aplikacji",
      navApps: "Aplikacje",
      navGuides: "Poradniki",
      navTop: "Start",
      footerTop: "TOP ↑",
    },
  };

  function isCrawler() {
    var ua = (navigator.userAgent || "").toLowerCase();
    if (typeof navigator.webdriver === "boolean" && navigator.webdriver) return true;
    return /googlebot|google-inspectiontool|bingbot|applebot|duckduckbot|yandex|baiduspider|slurp|facebot|facebookexternalhit|twitterbot|linkedinbot|discordbot|semrushbot|ahrefsbot|bytespider|gptbot|petalbot|ia_archiver/.test(
      ua
    );
  }

  function readStore() {
    try {
      var v = localStorage.getItem(KEY);
      return v && CODES.indexOf(v) >= 0 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function langFromPath(pathname) {
    for (var i = 0; i < PREFIXES.length; i++) {
      var lead = "/" + PREFIXES[i].prefix;
      if (pathname === lead || pathname.indexOf(lead + "/") === 0) return PREFIXES[i].code;
    }
    return "ja";
  }

  function detectBrowser() {
    var list =
      navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var raw = String(list[i]).toLowerCase();
      if (raw.indexOf("pt-br") === 0 || raw === "pt-br") return "pt-BR";
      if (raw.indexOf("pt") === 0) return "pt-BR";
      if (raw.indexOf("zh-hans") === 0 || raw === "zh-cn" || raw === "zh-sg") return "zh-Hans";
      if (raw.indexOf("zh-hant") === 0 || raw === "zh-tw" || raw === "zh-hk") return "zh-Hant";
      if (raw.indexOf("zh") === 0) return "zh-Hans";
      var primary = raw.split("-")[0];
      if (CODES.indexOf(primary) >= 0) return primary === "ja" ? "ja" : primary;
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

  function prefixFor(code) {
    for (var i = 0; i < PREFIXES.length; i++) {
      if (PREFIXES[i].code === code) return "/" + PREFIXES[i].prefix;
    }
    return "";
  }

  function basePaths(code) {
    if (code === "ja") return { home: "/", apps: "/#apps", guides: "/guides/" };
    var pre = prefixFor(code);
    return { home: pre + "/", apps: pre + "/#apps", guides: pre + "/guides/" };
  }

  function pickLang() {
    var stored = readStore();
    if (stored) return stored;
    var pathLang = langFromPath(window.location.pathname);
    if (pathLang !== "ja") return pathLang;
    return detectBrowser();
  }

  function htmlLang(code) {
    if (code === "zh-Hans") return "zh-Hans";
    if (code === "zh-Hant") return "zh-Hant";
    if (code === "pt-BR") return "pt-BR";
    return code;
  }

  if (isCrawler()) return;

  var code = pickLang();
  var t = COPY[code] || COPY.ja;
  var paths = basePaths(code);

  document.documentElement.lang = htmlLang(code);
  document.title = t.title;

  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t.desc);

  var map = {
    "brand-aria": t.brandAria,
    "nav-apps": t.navApps,
    "nav-guides": t.navGuides,
    "nav-top": t.navTop,
    "title-main": t.titleMain,
    "lead-1": t.lead1,
    "lead-2": t.lead2,
    "btn-home": t.home,
    "link-apps": t.apps,
    "footer-top": t.footerTop,
  };

  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.textContent = map[id];
  });

  var navEl = document.getElementById("main-nav");
  if (navEl) navEl.setAttribute("aria-label", t.nav);

  var brand = document.getElementById("brand-link");
  if (brand) {
    brand.setAttribute("href", paths.home);
    brand.setAttribute("aria-label", t.brandAria);
  }
  var na = document.getElementById("nav-apps");
  if (na) na.setAttribute("href", paths.apps);
  var ng = document.getElementById("nav-guides");
  if (ng) ng.setAttribute("href", paths.guides);
  var nt = document.getElementById("nav-top");
  if (nt) nt.setAttribute("href", paths.home);
  var bh = document.getElementById("btn-home-link");
  if (bh) bh.setAttribute("href", paths.home);
  var la = document.getElementById("link-apps");
  if (la) la.setAttribute("href", paths.apps);
  var ft = document.getElementById("footer-top");
  if (ft) ft.setAttribute("href", paths.home);
})();