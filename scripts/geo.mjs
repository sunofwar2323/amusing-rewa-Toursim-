/**
 * One-off: draws the outline of Bhutan (Natural Earth, public domain) and the
 * contour-line textures. Output is committed; run `npm run geo` to redraw.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { feature } from "topojson-client";
import { geoEquirectangular, geoMercator, geoPath } from "d3-geo";
import { contours } from "d3-contour";
import { SITE, GENERATED } from "./lib/paths.mjs";

const topo = JSON.parse(readFileSync(join(SITE, "node_modules/world-atlas/countries-10m.json"), "utf8"));
const bhutan = feature(topo, topo.objects.countries).features.find((f) => f.properties.name === "Bhutan");
const W = 1000, H = 560, projection = geoMercator().fitExtent([[24, 24], [W - 24, H - 24]], bhutan);
// approximate town or valley positions, [longitude, latitude]
const at = { paro: [89.42, 27.43], thimphu: [89.64, 27.47], punakha: [89.86, 27.59], phobjikha: [90.18, 27.46], haa: [89.28, 27.38], gasa: [89.73, 27.9], trongsa: [90.51, 27.5], bumthang: [90.75, 27.56], zhemgang: [90.66, 27.21], mongar: [91.24, 27.27], lhuentse: [91.18, 27.67], trashigang: [91.55, 27.33], trashiyangtse: [91.5, 27.61], "samdrup-jongkhar": [91.5, 26.82], "merak-and-sakteng": [91.87, 27.34], gelephu: [90.49, 26.88], phuentsholing: [89.39, 26.87], samtse: [89.1, 26.92], dagana: [89.88, 27.07], tsirang: [90.12, 27.01] };
const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(1));
const points = Object.fromEntries(Object.entries(at).map(([k, v]) => [k, projection(v).map((n) => +n.toFixed(1))]));
// the same frame in web map metres, for scripts/satellite.mjs
const metres = ([lon, lat]) => [(lon * Math.PI / 180) * 6378137, Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 6378137];
const [west, south] = metres(projection.invert([0, H])), [east, north] = metres(projection.invert([W, 0])), bounds = [west, south, east, north].map((n) => +n.toFixed(1));
mkdirSync(GENERATED, { recursive: true });
writeFileSync(join(GENERATED, "map.json"), JSON.stringify({ width: W, height: H, bounds, outline: round(geoPath(projection)(bhutan)), points }) + "\n");

/* the part of the world between London, Singapore and Shanghai, for the company page */
const landTopo = JSON.parse(readFileSync(join(SITE, "node_modules/world-atlas/land-110m.json"), "utf8"));
const WW = 1000, WH = 560, world = geoEquirectangular().scale(334).center([63, 30]).translate([WW / 2, WH / 2]).clipExtent([[0, 0], [WW, WH]]);
const cities = { bhutan: [89.64, 27.47], london: [-0.13, 51.51], shanghai: [121.47, 31.23], singapore: [103.82, 1.35], thailand: [100.5, 13.75] };
writeFileSync(join(GENERATED, "world.json"), JSON.stringify({ width: WW, height: WH, land: round(geoPath(world)(feature(landTopo, landTopo.objects.land))), points: Object.fromEntries(Object.entries(cities).map(([k, v]) => [k, world(v).map((n) => +n.toFixed(1))])) }) + "\n");

/* contour texture: a smooth ridge field, drawn as thin lines */
function field(w, h, seed) {
  const peaks = Array.from({ length: 13 }, (_, i) => { const r = (n) => { const x = Math.sin(seed * 97 + i * 31.7 + n * 12.9) * 43758.5453; return x - Math.floor(x); }; return [r(1) * w, r(2) * h, (0.09 + r(3) * 0.17) * w, (r(4) * 1.4 - 0.35), 0.5 + r(5), r(6) * Math.PI]; });
  const v = new Float64Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (const [px, py, r, a, e, t] of peaks) { const dx = (x - px) * Math.cos(t) + (y - py) * Math.sin(t), dy = -(x - px) * Math.sin(t) + (y - py) * Math.cos(t); s += a * Math.exp(-((dx * dx) / (r * r) + (dy * dy) / (r * r * e))); } s += 0.05 * Math.sin(x / 11 + y / 17) + 0.04 * Math.sin(y / 9 - x / 23); v[y * w + x] = s; }
  return v;
}
for (const [name, seed, color] of [["contours-ink", 3, "#1c3a34"], ["contours-light", 8, "#dfe9e2"]]) {
  const w = 200, h = 125, k = 8, v = field(w, h, seed), max = Math.max(...v), min = Math.min(...v);
  const lines = contours().size([w, h]).thresholds(Array.from({ length: 15 }, (_, i) => min + ((i + 1) * (max - min)) / 16))(v);
  // open rings along the frame edge so the border is not drawn
  const d = lines.flatMap((c) => c.coordinates.flat()).map((ring) => { let pen = false, s = ""; for (const [x, y] of ring) { const edge = x <= 0.6 || y <= 0.6 || x >= w - 0.6 || y >= h - 0.6; if (edge) { pen = false; continue; } s += `${pen ? "L" : "M"}${(x * k).toFixed(0)} ${(y * k).toFixed(0)}`; pen = true; } return s; }).join("");
  writeFileSync(join(SITE, "public", name + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w * k} ${h * k}" preserveAspectRatio="xMidYMid slice"><path d="${d}" fill="none" stroke="${color}" stroke-width="1.2"/></svg>`);
}
console.log("geo: outline, 20 points and contour textures written");
