// Create PascalCase privacy redirect stubs on GitHub (linux-only paths; safe via Contents API).
// Run: node scripts/publish-privacy-case-aliases.mjs
import { execFileSync } from "node:child_process";

const ORIGIN = "https://studioobara.github.io";
const REPO = "studioobara/studioobara.github.io";
const BRANCH = "main";

const PASCAL = {
  deskharbor: "DeskHarbor",
  lazyswitch: "LazySwitch",
  memopalette: "MemoPalette",
  vireluno: "Vireluno",
  "vireluno-android": "Vireluno-android",
  cursorbeacon: "CursorBeacon",
  focusaura: "FocusAura",
  iconblind: "IconBlind",
  nightveil: "NightVeil",
};

function redirectHtml(slug) {
  const url = `${ORIGIN}/privacy/${slug}`;
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0;url=${url}">
<script>location.replace(${JSON.stringify(url)})<\/script>
<title>Privacy Policy | Studio Obara</title>
</head><body><p><a href="${url}">Privacy policy</a></p></body></html>
`;
}

function ghPut(filePath, content) {
  const b64 = Buffer.from(content, "utf8").toString("base64");
  const apiPath = `repos/${REPO}/contents/${filePath}?ref=${BRANCH}`;
  let sha;
  try {
    sha = execFileSync("gh", ["api", apiPath, "-q", ".sha"], { encoding: "utf8" }).trim();
  } catch {
    /* new file */
  }
  const body = {
    message: `Add privacy redirect ${filePath}`,
    content: b64,
    branch: BRANCH,
    ...(sha ? { sha } : {}),
  };
  execFileSync(
    "gh",
    ["api", "-X", "PUT", `repos/${REPO}/contents/${filePath}`, "--input", "-"],
    { input: JSON.stringify(body), stdio: ["pipe", "inherit", "inherit"] },
  );
}

const slugs = [
  "deskharbor",
  "lazyswitch",
  "memopalette",
  "vireluno",
  "vireluno-android",
  "cursorbeacon",
  "focusaura",
  "iconblind",
  "nightveil",
];

for (const slug of slugs) {
  const alias = PASCAL[slug];
  const html = redirectHtml(slug);
  ghPut(`privacy/${alias}.html`, html);
  ghPut(`privacy/${alias}/index.html`, html);
}

console.log("Published PascalCase privacy redirects via GitHub API.");