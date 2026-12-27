/**
 * Copies approved photographs from ../Image into public/media as optimised
 * WebP and writes a manifest with sizes and blur placeholders. Originals are
 * only read. Unchanged files are skipped, removed ones drop out.
 * Places without a photograph of their own use the free-licence ones in content/images.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import sharp from "sharp";
import { GENERATED, SITE, sourceDir } from "./lib/paths.mjs";
import { slugify } from "./lib/markdown.mjs";

const src = sourceDir("Image"), stock = join(SITE, "content/images");
const out = join(SITE, "public/media");
const manifestPath = join(GENERATED, "media.json");
if (!src) { console.log("images: Image folder not found, using the committed copies"); process.exit(0); }
mkdirSync(out, { recursive: true }); mkdirSync(GENERATED, { recursive: true });

const old = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : /\.(jpe?g|png|webp|avif)$/i.test(e.name) ? [join(d, e.name)] : []);
// extra-image mostly repeats the other folders, so it is read last and duplicates are dropped
const order = (f) => (f.includes("extra-image") ? 1 : 0);
// placed separately: the About, guest and charity photos (src/content/about-images.ts) and the logo (scripts/logo.mjs)
const files = walk(src).filter((f) => !/\/(about-us[^/]*|guest[^/]*|new image|logo)\//i.test(f)).sort((a, b) => order(a) - order(b) || a.localeCompare(b)).map((f) => [src, f]);
// read last: a photo with the same name in ../Image replaces the free one
if (existsSync(stock)) files.push(...walk(stock).sort().map((f) => [stock, f]));

const manifest = {}, seen = new Map(); let made = 0;
for (const [root, f] of files) {
  const buf = readFileSync(f), hash = createHash("sha1").update(buf).digest("hex").slice(0, 10);
  if (seen.has(hash)) continue;
  const id = slugify(relative(root, f).replace(/\.\w+$/, "").replace(/-optimized$/, "").replace(/\//g, "-"));
  if (root === stock && manifest[id]) continue;
  seen.set(hash, id);
  const file = join(out, `${id}.webp`);
  if (old[id]?.hash === hash && Boolean(old[id].stock) === (root === stock) && existsSync(file)) { manifest[id] = old[id]; continue; }
  const info = await sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(file);
  const blur = await sharp(buf).rotate().resize(16).webp({ quality: 40 }).toBuffer();
  const { dominant: c } = await sharp(buf).stats();
  manifest[id] = { id, folder: relative(root, f).split("/").slice(0, -1).join("/"), name: relative(root, f).split("/").pop().replace(/\.\w+$/, ""), src: `/media/${id}.webp`, width: info.width, height: info.height, blur: `data:image/webp;base64,${blur.toString("base64")}`, tone: `rgb(${c.r} ${c.g} ${c.b})`, hash, ...(root === stock && { stock: true }) };
  made++;
}
for (const f of readdirSync(out)) if (f.endsWith(".webp") && !manifest[f.slice(0, -5)]) rmSync(join(out, f));
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");
console.log(`images: ${Object.keys(manifest).length} in use, ${made} processed`);
