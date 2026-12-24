import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const ASSETS = path.resolve("assets/screenshots");
const SRC = [
  {
    in: path.resolve(
      "C:/Users/小原（タクミ）/.grok/agent-host-daemon/projects/B-studio-obara/assets/Vireluno-1798117466320-00752ddf-abcc-43ff-b475-67f8c348e7d1.png"
    ),
    out: "vireluno-android-editor.webp",
    crop: { left: 0.008, top: 0.03, width: 0.984, height: 0.94 },
    trim: false,
    maxW: 1400,
  },
  {
    in: path.resolve(
      "C:/Users/小原（タクミ）/.grok/agent-host-daemon/projects/B-studio-obara/assets/Vireluno-1798117407551-9cdd4a4b-735a-4bc3-a703-de937bf44def.jpg"
    ),
    out: "vireluno-android-objects.webp",
    crop: { left: 0.1, top: 0.03, width: 0.78, height: 0.7 },
    trim: false,
    maxW: 1100,
  },
];

fs.mkdirSync(ASSETS, { recursive: true });

for (const job of SRC) {
  let pipe = sharp(job.in);
  const meta = await pipe.metadata();
  console.log(path.basename(job.in), meta.width, meta.height);

  if (job.crop) {
    const { left, top, width, height } = job.crop;
    const w = meta.width;
    const h = meta.height;
    pipe = sharp(job.in).extract({
      left: Math.round(w * left),
      top: Math.round(h * top),
      width: Math.round(w * width),
      height: Math.round(h * height),
    });
  }

  if (job.trim) {
    pipe = pipe.trim({ threshold: 12 });
  }

  const trimmed = await pipe.toBuffer({ resolveWithObject: true });
  console.log("  after prep:", trimmed.info.width, trimmed.info.height);

  let w = trimmed.info.width;
  let h = trimmed.info.height;
  if (w > job.maxW) {
    h = Math.round((h * job.maxW) / w);
    w = job.maxW;
  }

  const outPath = path.join(ASSETS, job.out);
  await sharp(trimmed.data).resize(w, h).webp({ quality: 88 }).toFile(outPath);
  console.log("  wrote", outPath, w, h);
}