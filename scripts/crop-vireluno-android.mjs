// Crops user-supplied shots for /vireluno #android. Run: node scripts/crop-vireluno-android.mjs
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const BASE =
  "C:/Users/小原（タクミ）/.grok/agent-host-daemon/projects/B-studio-obara/assets";
const ASSETS = path.resolve("assets/screenshots");

const SRC = [
  {
    in: path.join(BASE, "Screenshot_20261224-222155-3896b7a5-092d-49a4-9385-e0e6026dd381.png"),
    out: "vireluno-android-editor.webp",
    crop: { left: 0, top: 0.015, width: 1, height: 0.985 },
    maxW: 900,
  },
  {
    in: path.join(BASE, "Vireluno-1798117407551-9cdd4a4b-735a-4bc3-a703-de937bf44def.jpg"),
    out: "vireluno-android-objects.webp",
    crop: { left: 0.1, top: 0.03, width: 0.78, height: 0.7 },
    maxW: 1100,
  },
  {
    in: path.join(BASE, "Vireluno-1798117466320-00752ddf-abcc-43ff-b475-67f8c348e7d1.png"),
    out: "vireluno-android-mail.webp",
    crop: { left: 0.008, top: 0.03, width: 0.984, height: 0.94 },
    maxW: 1400,
  },
  {
    in: path.join(BASE, "Vireluno-1798118257901__1_-1877696f-4d2d-4e08-92d5-3975f0abb9f2.png"),
    out: "vireluno-android-markup-site.webp",
    crop: { left: 0.03, top: 0.075, width: 0.94, height: 0.83 },
    maxW: 900,
  },
];

fs.mkdirSync(ASSETS, { recursive: true });

for (const job of SRC) {
  const meta = await sharp(job.in).metadata();
  const { left, top, width, height } = job.crop;
  const w = meta.width;
  const h = meta.height;
  const buf = await sharp(job.in)
    .extract({
      left: Math.round(w * left),
      top: Math.round(h * top),
      width: Math.round(w * width),
      height: Math.round(h * height),
    })
    .toBuffer({ resolveWithObject: true });
  let outW = buf.info.width;
  let outH = buf.info.height;
  if (outW > job.maxW) {
    outH = Math.round((outH * job.maxW) / outW);
    outW = job.maxW;
  }
  await sharp(buf.data).resize(outW, outH).webp({ quality: 88 }).toFile(path.join(ASSETS, job.out));
  console.log("wrote", job.out, outW, outH);
}