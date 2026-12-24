// Crops user-supplied shots for /vireluno #android. Run: node scripts/crop-vireluno-android.mjs
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const ASSETS = path.resolve("assets/screenshots");
const SRC = [
  {
    in: path.resolve(
      "C:/Users/小原（タクミ）/.grok/agent-host-daemon/projects/B-studio-obara/assets/Screenshot_20261224-222155-3896b7a5-092d-49a4-9385-e0e6026dd381.png"
    ),
    out: "vireluno-android-editor.webp",
    crop: { left: 0, top: 0.015, width: 1, height: 0.985 },
    maxW: 900,
  },
  {
    in: path.resolve(
      "C:/Users/小原（タクミ）/.grok/agent-host-daemon/projects/B-studio-obara/assets/Vireluno-1798117407551-9cdd4a4b-735a-4bc3-a703-de937bf44def.jpg"
    ),
    out: "vireluno-android-objects.webp",
    crop: { left: 0.1, top: 0.03, width: 0.78, height: 0.7 },
    maxW: 1100,
  },
];

fs.mkdirSync(ASSETS, { recursive: true });

for (const job of SRC) {
  const meta = await sharp(job.in).metadata();
  const { left, top, width, height } = job.crop;
  const w = meta.width;
  const h = meta.height;
  let pipe = sharp(job.in).extract({
    left: Math.round(w * left),
    top: Math.round(h * top),
    width: Math.round(w * width),
    height: Math.round(h * height),
  });
  const buf = await pipe.toBuffer({ resolveWithObject: true });
  let outW = buf.info.width;
  let outH = buf.info.height;
  if (outW > job.maxW) {
    outH = Math.round((outH * job.maxW) / outW);
    outW = job.maxW;
  }
  const outPath = path.join(ASSETS, job.out);
  await sharp(buf.data).resize(outW, outH).webp({ quality: 88 }).toFile(outPath);
  console.log("wrote", job.out, outW, outH);
}