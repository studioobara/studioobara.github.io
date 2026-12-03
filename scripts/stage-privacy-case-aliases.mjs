// Stage PascalCase privacy redirect stubs in git index (Windows-safe; files differ only by case).
// Run: node scripts/stage-privacy-case-aliases.mjs  then commit.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const ORIGIN = "https://studioobara.github.io";

const PASCAL = {
  deskharbor: "DeskHarbor",
  lazyswitch: "LazySwitch",
  memopalette: "MemoPalette",
  vireluno: "Vireluno",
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

function stageGitFile(repoPath, content) {
  const tmp = path.join(os.tmpdir(), `privacy-alias-${path.basename(repoPath)}.html`);
  fs.writeFileSync(tmp, content, "utf8");
  const hash = execFileSync("git", ["hash-object", "-w", tmp], { encoding: "utf8" }).trim();
  fs.unlinkSync(tmp);
  try {
    execFileSync("git", ["update-index", "--add", "--cacheinfo", "100644", hash, repoPath], {
      cwd: ROOT,
      stdio: "pipe",
    });
  } catch (e) {
    execFileSync("git", ["update-index", "--force-add", "--cacheinfo", "100644", hash, repoPath], {
      cwd: ROOT,
      stdio: "pipe",
    });
  }
  console.log("staged", repoPath);
}

for (const [slug, alias] of Object.entries(PASCAL)) {
  const html = redirectHtml(slug);
  stageGitFile(`privacy/${alias}.html`, html);
  stageGitFile(`privacy/${alias}/index.html`, html);
}