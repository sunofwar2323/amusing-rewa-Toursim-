/** Shared by the satellite maps. All positions are in the 1000 x 560 frame of map.json. */
export type MapData = { width: number; height: number; outline: string; points: Record<string, [number, number]> };
export type View = { x: number; y: number; w: number; h: number };
export type Label = { x: number; y: number; anchor: "start" | "middle" | "end"; clear: boolean };

/** The part of the map that holds these points with some country around them. */
export function viewOf(map: MapData, pts: [number, number][], ratio: number, minWidth: number): View {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const w = Math.min(map.width, map.height * ratio, Math.max(minWidth, (x1 - x0) * 1.32 + 40, ((y1 - y0) * 1.5 + 40) * ratio)), h = w / ratio;
  const fit = (mid: number, size: number, max: number) => Math.max(0, Math.min(max - size, mid - size / 2));
  return { x: fit((x0 + x1) / 2, w, map.width), y: fit((y0 + y1) / 2, h, map.height), w, h };
}

type Point = [number, number];
const bow = ([a, b]: Point, [x, y]: Point): Point => [+((a + x) / 2).toFixed(1), +((b + y) / 2 - Math.hypot(x - a, y - b) * 0.16).toFixed(1)];

/** A gently bowed line through the points. */
export const routePath = (pts: Point[]) => pts.map((p, i) => (i ? `Q${bow(pts[i - 1], p).join(" ")} ${p.join(" ")}` : `M${p.join(" ")}`)).join("");

/** Spots along that line, for names to keep clear of. */
export const alongRoute = (pts: Point[]): Point[] => pts.slice(1).flatMap((p, i) => {
  const a = pts[i], c = bow(a, p);
  return Array.from({ length: 24 }, (_, n): Point => { const t = (n + 0.5) / 24, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * p[0], u * u * a[1] + 2 * u * t * c[1] + t * t * p[1]]; });
});

type Box = [x0: number, y0: number, x1: number, y1: number];
const over = (a: Box, b: Box) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
const textWidth = (s: string, size: number) => [...s].reduce((n, c) => n + (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? 1 : 0.6), 0) * size;

/** Puts each name beside its dot where it does not run over another name, a dot, the route or the edge. */
export function placeLabels(items: { name: string; xy: [number, number] }[], view: View, size: number, dot: number, line: Point[] = []): Label[] {
  const dots = items.map(({ xy: [x, y] }): Box => [x - dot, y - dot, x + dot, y + dot]), taken: Box[] = [];
  return items.map(({ name, xy: [x, y] }, i) => {
    const w = textWidth(name, size), g = dot + size * 0.32, up = size * 0.78, down = size * 0.24;
    const tries: [dx: number, dy: number, anchor: Label["anchor"]][] = [[g, size * 0.34, "start"], [-g, size * 0.34, "end"], [0, -g - down, "middle"], [0, g + up, "middle"], [g * 0.7, -g * 0.8, "start"], [-g * 0.7, -g * 0.8, "end"], [g * 0.7, g * 0.6 + up, "start"], [-g * 0.7, g * 0.6 + up, "end"]];
    const scored = tries.map(([dx, dy, anchor], n) => {
      const left = x + dx - (anchor === "end" ? w : anchor === "middle" ? w / 2 : 0), box: Box = [left, y + dy - up, left + w, y + dy + down];
      const outside = w * size - over(box, [view.x + 6, view.y + 6, view.x + view.w - 6, view.y + view.h - 6]);
      const hit = taken.reduce((s, b) => s + over(box, b), 0) * 3 + dots.reduce((s, b, k) => s + (k === i ? 0 : over(box, b)), 0) * 2;
      return { box, label: { x: x + dx, y: y + dy, anchor }, hit, cost: hit + line.filter(([a, b]) => a > box[0] && a < box[2] && b > box[1] && b < box[3]).length * size * 1.5 + Math.max(0, outside - w * size * 0.02) * 4 + n * 0.5 };
    });
    const best = scored.reduce((a, b) => (b.cost < a.cost ? b : a));
    taken.push(best.box);
    return { ...best.label, clear: best.hit < size * size * 0.2 };
  });
}
