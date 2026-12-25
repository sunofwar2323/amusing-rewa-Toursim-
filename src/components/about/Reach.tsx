import world from "@/content/generated/world.json";
import { getT } from "@/i18n/server";

const CITIES = [
  { id: "shanghai", label: "Shanghai", dx: 18, dy: 6, anchor: "start" }, { id: "singapore", label: "Singapore", dx: 18, dy: 8, anchor: "start" },
  { id: "london", label: "London", dx: 0, dy: -20, anchor: "middle" }, { id: "thailand", label: "Thailand", dx: -18, dy: 8, anchor: "end" },
] as const;

/** Where the company can be reached, drawn as lines running out from Bhutan. */
export async function Reach() {
  const t = await getT(), points = world.points as unknown as Record<string, [number, number]>, [bx, by] = points.bhutan;
  return (
    <div className="reach">
      <svg viewBox={`0 0 ${world.width} ${world.height}`} aria-hidden="true" data-reveal>
        <path d={world.land} className="reach-land" />
        {CITIES.map((c, i) => { const [x, y] = points[c.id], lift = Math.hypot(x - bx, y - by) * 0.28; return <path key={c.id} className="reach-arc" pathLength={1} style={{ "--i": i } as React.CSSProperties} d={`M${bx} ${by}Q${(x + bx) / 2} ${(y + by) / 2 - lift} ${x} ${y}`} />; })}
        {CITIES.map((c) => { const [x, y] = points[c.id]; return <g key={c.id}><circle cx={x} cy={y} r="7" /><text x={x + c.dx} y={y + c.dy} textAnchor={c.anchor}>{t(c.label)}</text></g>; })}
        <g className="reach-home"><circle cx={bx} cy={by} r="10" /><text x={bx - 18} y={by + 7} textAnchor="end">{t("Bhutan")}</text></g>
      </svg>
      <ul>{CITIES.map((c, i) => <li key={c.id} data-reveal style={{ "--i": i } as React.CSSProperties}>{t(c.label)}</li>)}</ul>
    </div>
  );
}
