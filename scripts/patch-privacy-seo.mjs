import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "privacy");
const ORIGIN = "https://studioobara.pages.dev";

const apps = [
  ["iconblind", "IconBlind"],
  ["cursorbeacon", "CursorBeacon"],
  ["deskharbor", "DeskHarbor"],
  ["focusaura", "FocusAura"],
  ["lazyswitch", "LazySwitch"],
  ["memopalette", "MemoPalette"],
  ["nightveil", "NightVeil"],
  ["vireluno", "Vireluno"],
];

for (const [key, name] of apps) {
  const file = path.join(ROOT, key, "index.html");
  const title = `${name} Privacy Policy | Data Collection & Local Settings | Studio Obara`;
  const desc = `Privacy policy for ${name}, a Windows app by Studio Obara. The app does not collect personal information; settings are stored locally on your PC. Offline features, no analytics telemetry.`;
  let html = fs.readFileSync(file, "utf8");
  if (!html.includes('name="robots"')) {
    html = html.replace(
      /<meta name="viewport"[^>]*>/i,
      (m) => `${m}<meta name="robots" content="noindex, follow">`
    );
  }
  if (!html.includes('name="description"')) {
    html = html.replace(
      /<meta name="viewport"[^>]*>/i,
      (m) => `${m}<meta name="description" content="${desc}">`
    );
  } else {
    html = html.replace(/<meta name="description" content="[^"]*">/i, `<meta name="description" content="${desc}">`);
  }
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  fs.writeFileSync(file, html);
  console.log("ok", key, [...desc].length);
}