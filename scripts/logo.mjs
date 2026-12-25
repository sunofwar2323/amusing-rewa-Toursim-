/** Makes the site's logo files from the transparent logo: node scripts/logo.mjs ["path/to/logo.png"] */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { SITE, sourceDir } from "./lib/paths.mjs";

const src = process.argv[2] || join(sourceDir("Image"), "logo/logo.png"), out = join(SITE, "public/logo");
mkdirSync(out, { recursive: true });
const { data, info } = await sharp(await sharp(src).trim().toBuffer()).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info, raw = { raw: { width: w, height: h, channels: 4 } };

// on dark backgrounds the lettering turns white, as in the company's dark version, and the green is lifted so it shows
const WHITE = [246, 244, 236], GREEN = [52, 138, 112];
const dark = Buffer.from(data), emblem = Buffer.from(data);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = (y * w + x) * 4, inText = y > h * 0.45 && x > w * (y < h * 0.71 ? 0.41 : 0.445);
  const t = Math.min(1, Math.max(0, 1 - (Math.max(data[i], data[i + 1], data[i + 2]) - 45) / 90));
  for (let c = 0; c < 3; c++) dark[i + c] = data[i + c] * (1 - t) + (inText ? WHITE : GREEN)[c] * t;
  if (inText) emblem[i + 3] = 0;
}
for (const [name, px] of [["light", data], ["dark", dark]]) {
  const f = await sharp(px, raw).resize({ width: 640 }).webp({ quality: 88, alphaQuality: 95 }).toFile(join(out, `${name}.webp`));
  console.log(`logo ${name}: ${f.width} x ${f.height}, ${Math.round(f.size / 1024)} KB`);
}

// browser tab and phone home screen: the mountains and the ribbon
const tile = "#f7f6f0";
const part = await sharp(emblem, raw).extract({ left: 0, top: Math.round(h * 0.2), width: Math.round(w * 0.445), height: h - Math.round(h * 0.2) }).png().toBuffer();
const face = await sharp(await sharp(part).trim().toBuffer()).resize(456, 456, { fit: "contain", background: "#0000" }).png().toBuffer();
const icon = await sharp({ create: { width: 512, height: 512, channels: 4, background: tile } }).composite([{ input: face, left: 28, top: 28 }]).png().toBuffer();
const round = Buffer.from('<svg width="512" height="512"><rect width="512" height="512" rx="112"/></svg>');
await sharp(await sharp(icon).composite([{ input: round, blend: "dest-in" }]).png().toBuffer()).resize(192).png().toFile(join(SITE, "src/app/icon.png"));
await sharp(icon).resize(180).flatten({ background: tile }).png().toFile(join(SITE, "src/app/apple-icon.png"));

// the picture beside "Our story" on About the Company
const wide = await sharp(data, raw).resize({ width: 1500 }).png().toBuffer();
await sharp({ create: { width: 1800, height: 1200, channels: 3, background: "#ffffff" } }).composite([{ input: wide }]).jpeg({ quality: 92 }).toFile(join(SITE, "public/images/about/company-story.jpg"));
