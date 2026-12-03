// Generates docs/i18n/data/setora-rows.mjs from Setora (WindowsRefine) UI strings.
//   node docs/i18n/data/gen-setora-rows.mjs
//
// Requires the app repo at ../WindowsRefine (sibling of studio-obara) or SETORA_APP_ROOT.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STUDIO = path.resolve(HERE, "..", "..", "..");
const APP_ROOT =
  process.env.SETORA_APP_ROOT ||
  path.resolve(STUDIO, "..", "WindowsRefine");

const LANG_MAP = [
  { site: "ja", suffix: "Ja", listHdr: "一覧で切り替えられる設定（全23件）" },
  { site: "en", suffix: "En", listHdr: "All 23 rows you can switch from the list" },
  { site: "ko", suffix: "Ko", listHdr: "목록에서 전환할 수 있는 항목(총 23개)" },
  { site: "zh-Hans", suffix: "ZhHans", listHdr: "可在列表中切换的项目（共 23 项）" },
  { site: "zh-Hant", suffix: "ZhHant", listHdr: "可在清單中切換的項目（共 23 項）" },
  { site: "fr", suffix: "Fr", listHdr: "Les 23 lignes que vous pouvez basculer dans la liste" },
  { site: "de", suffix: "De", listHdr: "Alle 23 Einträge, die Sie in der Liste umschalten können" },
  { site: "it", suffix: "It", listHdr: "Tutte le 23 righe che puoi cambiare dall'elenco" },
  { site: "es", suffix: "Es", listHdr: "Las 23 filas que puedes cambiar desde la lista" },
  { site: "pt-BR", suffix: "PtBr", listHdr: "As 23 linhas que você pode alternar na lista" },
  { site: "pl", suffix: "Pl", listHdr: "Wszystkie 23 pozycje, które można przełączyć na liście" },
];

const CATEGORY_KEYS = [
  "ScreenChangesAlone",
  "WindowSnapLayouts",
  "KeyboardPrompts",
  "ExplorerAndFiles",
  "OnSignIn",
];

const CATEGORY_FOR_INDEX = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 4, 4];

const INTRO = {
  ja: "メイン画面の一覧と同じ項目名・説明文です。",
  en: "Same row titles and descriptions as on the app’s main list.",
  ko: "앱 기본 화면 목록과 같은 항목 이름·설명입니다.",
  "zh-Hans": "与应用程序主列表中的行标题和说明相同。",
  "zh-Hant": "與應用程式主清單中的列標題與說明相同。",
  fr: "Les mêmes intitulés et textes que dans la liste principale de l’application.",
  de: "Dieselben Zeilentitel und Beschreibungstexte wie in der App-Liste.",
  it: "Stessi titoli e testi descrittivi dell’elenco principale dell’app.",
  es: "Los mismos títulos y textos descriptivos que en la lista principal de la aplicación.",
  "pt-BR": "Os mesmos títulos e textos descritivos da lista principal do aplicativo.",
  pl: "Te same tytuły i opisy co na głównej liście w aplikacji.",
};

function parseWcharArray(cpp, name) {
  const re = new RegExp(`static const wchar_t\\* ${name}\\[\\] = \\{([\\s\\S]*?)\\};`);
  const m = cpp.match(re);
  if (!m) throw new Error(`array ${name} not found`);
  const out = [];
  const sre = /L"((?:[^"\\]|\\.)*)"/g;
  let sm;
  while ((sm = sre.exec(m[1]))) {
    out.push(
      sm[1]
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, "\r")
        .replace(/\\t/g, "\t")
        .replace(/\\"/g, '"'),
    );
  }
  return out;
}

function featureEnumIndices() {
  const types = fs.readFileSync(path.join(APP_ROOT, "RefineTypes.h"), "utf8");
  const m = types.match(/enum class RefineFeatureId : int \{([\s\S]*?)\n\};/);
  if (!m) throw new Error("RefineFeatureId not found");
  const names = m[1]
    .split(",")
    .map((s) => s.trim().split(/\s+/)[0])
    .filter((s) => s && s !== "Count");
  const nameToIdx = Object.fromEntries(names.map((n, i) => [n, i]));
  const cat = fs.readFileSync(path.join(APP_ROOT, "RefineFeatures.cpp"), "utf8");
  const start = cat.indexOf("constexpr RefineFeatureMeta kCatalog[]");
  const slice = cat.slice(start);
  const end = slice.indexOf("\n};");
  const block = slice.slice(0, end);
  const catalogNames = [...block.matchAll(/\{\s*RefineFeatureId::(\w+)/g)].map((x) => x[1]);
  if (catalogNames.length !== 23) throw new Error(`catalog length ${catalogNames.length}, expected 23`);
  return { nameToIdx, catalogNames };
}

// Same strings as GetRefineCategoryName Pick11 in RefineI18n.cpp
const CATEGORY_TABLE = {
  ScreenChangesAlone: [
    "勝手に画面が変わる・開く",
    "Screen changes or opens by itself",
    "화면이 저절로 바뀌거나 열림",
    "屏幕自己切换或打开",
    "螢幕自行切換或開啟",
    "L'écran change ou s'ouvre tout seul",
    "Bildschirm wechselt oder öffnet sich von selbst",
    "Lo schermo cambia o si apre da solo",
    "La pantalla cambia o se abre sola",
    "A tela muda ou abre sozinha",
    "Ekran sam się zmienia lub otwiera",
  ],
  WindowSnapLayouts: [
    "ウィンドウを動かすとスナップ レイアウトが出る",
    "Snap layouts appear when you move windows",
    "창을 움직이면 스냅 레이아웃이 나타남",
    "移动窗口时出现贴靠布局",
    "移動視窗時出現貼齊版面配置",
    "Les dispositions d'ancrage s'affichent quand vous déplacez des fenêtres",
    "Beim Verschieben von Fenstern erscheinen Snap-Layouts",
    "Spostando le finestre compaiono i layout snap",
    "Al mover ventanas aparecen los diseños de ajuste",
    "Ao mover janelas aparecem os layouts de ajuste",
    "Przy przesuwaniu okien pojawiają się układy przyciągania",
  ],
  KeyboardPrompts: [
    "キーを押すと、勝手に何か起きる",
    "Keys trigger something you did not want",
    "키를 누르면 원하지 않는 일이 일어남",
    "按下按键时，会自动发生某些操作",
    "按下按鍵時，會自動發生某些動作",
    "Appuyer sur une touche déclenche quelque chose tout seul",
    "Tastendruck löst ungewollt etwas aus",
    "Premendo un tasto succede qualcosa da solo",
    "Al pulsar una tecla ocurre algo solo",
    "Pressionar uma tecla faz algo acontecer sozinho",
    "Naciśnięcie klawisza samo coś uruchamia",
  ],
  ExplorerAndFiles: [
    "ファイル名や種類が分かりにくい",
    "File names are hard to read",
    "파일 이름·종류가 잘 안 보임",
    "文件名或类型难以辨认",
    "檔案名稱或類型難以辨認",
    "Noms ou types de fichiers difficiles à lire",
    "Dateinamen oder -typen schwer erkennbar",
    "Nomi o tipi di file difficili da capire",
    "Nombres o tipos de archivo difíciles de ver",
    "Nomes ou tipos de arquivo difíceis de ver",
    "Nazwy lub typy plików trudne do odczytania",
  ],
  OnSignIn: [
    "再起動やシャットダウンのあと",
    "After a restart or shutdown",
    "다시 시작하거나 종료한 뒤",
    "重启或关机之后",
    "重新啟動或關機之後",
    "Après un redémarrage ou un arrêt",
    "Nach einem Neustart oder Herunterfahren",
    "Dopo un riavvio o uno spegnimento",
    "Después de reiniciar o apagar",
    "Depois de reiniciar ou desligar",
    "Po ponownym uruchomieniu lub wyłączeniu",
  ],
};

function categoryTable() {
  return CATEGORY_TABLE;
}

function jsString(s) {
  return JSON.stringify(s);
}

function buildLang({ site, suffix, listHdr }, catalogCpp, i18nCats, { nameToIdx, catalogNames }) {
  const titles = parseWcharArray(catalogCpp, `kFeatTitle${suffix}`);
  const descs = parseWcharArray(catalogCpp, `kFeatDesc${suffix}`);
  const pickIndex = LANG_MAP.findIndex((l) => l.site === site);
  const groups = CATEGORY_KEYS.map((key, gi) => ({
    h: i18nCats[key][pickIndex],
    items: [],
    _gi: gi,
  }));

  for (let ci = 0; ci < catalogNames.length; ci++) {
    const idx = nameToIdx[catalogNames[ci]];
    const gi = CATEGORY_FOR_INDEX[ci];
    groups[gi].items.push({
      h: titles[idx],
      body: descs[idx].replace(/\s+/g, " ").trim(),
    });
  }

  for (const g of groups) delete g._gi;

  return {
    kicker: "SETTINGS LIST",
    h: listHdr,
    intro: INTRO[site],
    groups,
  };
}

function main() {
  if (!fs.existsSync(APP_ROOT)) {
    console.error(`Setora app root not found: ${APP_ROOT}`);
    process.exit(1);
  }
  const catalogCpp = fs.readFileSync(path.join(APP_ROOT, "RefineI18nCatalog.cpp"), "utf8");
  const cats = categoryTable();
  const catalogMeta = featureEnumIndices();

  const rowsFor = {};
  for (const lang of LANG_MAP) {
    rowsFor[lang.site] = buildLang(lang, catalogCpp, cats, catalogMeta);
  }

  const outPath = path.join(HERE, "setora-rows.mjs");
  const lines = [
    "// Auto-generated from WindowsRefine (RefineI18nCatalog.cpp / RefineI18n.cpp).",
    "// Do not edit by hand — run: node docs/i18n/data/gen-setora-rows.mjs",
    "",
    "export const rowsFor = " + JSON.stringify(rowsFor, null, 2).replace(/"([^"]+)":/g, "$1:") + ";",
    "",
  ];
  // Fix quoted keys that JSON.stringify adds for zh-Hans etc. — actually JSON is fine for export

  const body =
    `// Auto-generated from WindowsRefine (RefineI18nCatalog.cpp / RefineI18n.cpp).\n` +
    `// Do not edit by hand — run: node docs/i18n/data/gen-setora-rows.mjs\n\n` +
    `export const rowsFor = ${JSON.stringify(rowsFor, null, 2)};\n`;

  fs.writeFileSync(outPath, body, "utf8");
  console.log(`Wrote ${outPath} (${LANG_MAP.length} languages, 23 rows each).`);
}

main();