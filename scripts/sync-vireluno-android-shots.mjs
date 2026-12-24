// Copies android.shots from ja/en page source into translation files. Run after editing vireluno.mjs shots.
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const page = (await import(pathToFileURL("docs/i18n/pages/vireluno.mjs").href)).default;
const koShots = [
  {
    alt: "Android版 Vireluno 편집 화면",
    cap: "글자와 도형을 올려 두고, 선택해서 위치와 크기를 바꿀 수 있습니다.",
  },
  {
    alt: "Windows版 Vireluno로 만든 주석 이미지를 열어 편집하는 예",
    cap: "Windows 버전에서 만든 이미지도 Vireluno로 다시 열면 주석을 오브젝트로 고칠 수 있습니다.",
  },
  {
    alt: "Android Vireluno에서 메일 화면에 주석을 넣은 예",
    cap: "스크린샷이나 사진을 열고 화살표·테두리·형광펜·연번으로 전달할 부분을 표시할 수 있습니다.",
  },
  {
    alt: "스마트폰에서 Vireluno 소개 페이지에 주석을 넣은 예",
    cap: "필요한 기능을 단순한 조작으로 전달되는 이미지로.",
  },
];

for (const code of ["ko", "zh-Hans", "zh-Hant", "fr", "de", "it", "es", "pt-BR", "pl"]) {
  const f = `docs/i18n/translations/${code}/vireluno.mjs`;
  const tr = (await import(pathToFileURL(path.resolve(f)).href + "?s=" + Date.now())).default;
  tr.android.shots = code === "ko" ? koShots : page.langs.en.android.shots;
  fs.writeFileSync(f, `// ${code}: Vireluno page copy.\nexport default ${JSON.stringify(tr, null, 2)};\n`);
  console.log(code, tr.android.shots.length);
}