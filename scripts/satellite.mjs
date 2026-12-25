/**
 * One-off: the satellite picture under the maps, framed exactly like map.json.
 * Sentinel-2 cloudless 2016 by EOX is CC BY 4.0. Later years do not allow commercial use, so keep to this layer.
 * Output is committed; run `npm run satellite` after changing the map frame in geo.mjs.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { GENERATED, SITE } from "./lib/paths.mjs";

const { bounds } = JSON.parse(readFileSync(join(GENERATED, "map.json"), "utf8"));
const W = 2400, H = 1344, out = join(SITE, "public/maps");
const local = process.argv[2]; // an already downloaded copy
const raw = local && existsSync(local) ? readFileSync(local) : await download();
async function download() {
  const url = `https://tiles.maps.eox.at/wms?service=WMS&version=1.1.1&request=GetMap&layers=s2cloudless_3857&styles=&srs=EPSG:3857&bbox=${bounds.join(",")}&width=${W}&height=${H}&format=image/jpeg`;
  const res = await fetch(url);
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error(`satellite: ${res.status} ${(await res.text()).slice(0, 200)}`);
  return Buffer.from(await res.arrayBuffer());
}
const px = Float32Array.from(await sharp(raw).resize(W, H).removeAlpha().raw().toBuffer());

// Lift the shadowed valleys, keep snow from burning out
for (let i = 0; i < px.length; i++) { const v = px[i] / 255; px[i] = 255 * (0.94 * Math.pow(v, 0.66) + 0.012); }

// Two satellite passes meet along 28° N. Ease the step between them, column by column.
const SEAM = 231, REACH = 170, SMOOTH = 5;
for (let c = 0; c < 3; c++) {
  const mean = (x, y0, y1) => { let s = 0; for (let y = y0; y < y1; y++) s += px[(y * W + x) * 3 + c]; return s / (y1 - y0); };
  const step = Array.from({ length: W }, (_, x) => mean(x, SEAM - 7, SEAM - 1) - mean(x, SEAM + 1, SEAM + 7));
  const wide = (r) => step.map((_, x) => { let s = 0, n = 0; for (let k = -r; k <= r; k++) if (step[x + k] !== undefined) { s += step[x + k]; n++; } return s / n; });
  const fine = wide(SMOOTH), broad = wide(60);
  for (let y = SEAM - REACH; y < SEAM + REACH; y++) {
    const above = y < SEAM, d = above ? SEAM - y : y - SEAM + 1, far = (1 - d / REACH) ** 2, near = Math.max(0, 1 - d / 90) ** 2;
    for (let x = 0; x < W; x++) px[(y * W + x) * 3 + c] += (above ? -0.5 : 0.5) * (broad[x] * far + (fine[x] - broad[x]) * near);
  }
  // redraw the few rows on the join itself from the rows either side
  for (let y = SEAM - 4; y < SEAM + 5; y++) { const k = (y - SEAM + 5) / 10; for (let x = 0; x < W; x++) px[(y * W + x) * 3 + c] = px[((SEAM - 5) * W + x) * 3 + c] * (1 - k) + px[((SEAM + 5) * W + x) * 3 + c] * k; }
}
mkdirSync(out, { recursive: true });
const info = await sharp(Buffer.from(px.map((v) => Math.max(0, Math.min(255, v)))), { raw: { width: W, height: H, channels: 3 } })
  .modulate({ saturation: 1.12 }).sharpen({ sigma: 0.7 }).webp({ quality: 78 }).toFile(join(out, "bhutan.webp"));
console.log(`satellite: ${info.width} x ${info.height}, ${Math.round(info.size / 1024)} KB`);
