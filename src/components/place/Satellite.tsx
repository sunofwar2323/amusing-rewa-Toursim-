import Image from "next/image";
import type { ReactNode } from "react";
import type { MapData, View } from "@/lib/map";

const SOURCE = "https://s2maps.eu";

/** Satellite picture of Bhutan, cropped to `view`, with drawings on top. `share` is how much of the window width the map fills. */
export function Satellite({ map, view, share, credit, className = "", overlay, children }: { map: MapData; view: View; share: [phone: number, desktop: number]; credit?: "link" | "text"; className?: string; overlay?: ReactNode; children: ReactNode }) {
  const pct = (n: number) => `${+(n * 100).toFixed(3)}%`, zoom = map.width / view.w;
  const words = "Sentinel-2 cloudless by EOX";
  // asks for slightly less than full sharpness: the difference is hard to see and the file is about half the size
  return (
    <div className={`sat ${className}`} style={{ aspectRatio: `${view.w} / ${view.h}` }}>
      <div className="sat-pic" style={{ width: pct(zoom), height: pct(map.height / view.h), left: pct(-view.x / view.w), top: pct(-view.y / view.h) }}>
        <Image src="/maps/bhutan.webp" alt="" fill quality={60} sizes={`(max-width: 860px) ${Math.round(share[0] * zoom * 0.72)}vw, ${Math.round(share[1] * zoom * 0.8)}vw`} />
      </div>
      <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} aria-hidden="true" className="sat-land">
        <path d={`${map.outline}M-9 -9H${map.width + 9}V${map.height + 9}H-9Z`} fillRule="evenodd" className="beyond" />
        <path d={map.outline} className="border" />
      </svg>
      {children}
      {overlay}
      {credit && <p className="sat-credit">{credit === "link" ? <a href={SOURCE}>{words}</a> : words}</p>}
    </div>
  );
}
