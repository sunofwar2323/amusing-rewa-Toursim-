"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "@/components/site/Link";
import { useRef, useState } from "react";
import type { Media } from "@/lib/media";
import { ArrowRight } from "@/components/site/icons";
import { useT } from "@/i18n/client";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type MapPlace = { slug: string; name: string; region: string; line: string; photo: Media | null };
type MapData = { width: number; height: number; outline: string; points: Record<string, [number, number]> };
const LEFT = new Set(["haa", "samtse", "lhuentse", "gasa", "dagana", "zhemgang", "mongar", "phuentsholing"]);
const BELOW = new Set(["paro", "samdrup-jongkhar", "gelephu", "phobjikha", "trashigang"]);

function Shape({ map }: { map: MapData }) {
  return (
    <>
      <defs><clipPath id="bt"><path d={map.outline} /></clipPath></defs>
      <path d={map.outline} className="land" />
      <image href="/contours-ink.svg" width={map.width} height={map.height} preserveAspectRatio="xMidYMid slice" clipPath="url(#bt)" opacity="0.3" />
      <path d={map.outline} className="coast" />
    </>
  );
}

/** Choose a place on the map; its card opens alongside. */
export function BhutanMap({ map, places }: { map: MapData; places: MapPlace[] }) {
  const t = useT();
  const [slug, setSlug] = useState("punakha");
  const now = places.find((p) => p.slug === slug) ?? places[0];
  return (
    <div className="map">
      <div className="map-canvas">
        <svg viewBox={`0 0 ${map.width} ${map.height}`} role="group" aria-label={t("Map of Bhutan with places to visit")}>
          <Shape map={map} />
          {places.filter((p) => map.points[p.slug]).map((p) => {
            const [x, y] = map.points[p.slug], side = LEFT.has(p.slug) ? "end" : BELOW.has(p.slug) ? "middle" : "start";
            return (
              <g key={p.slug} className={`pin${p.slug === slug ? " on" : ""}`} transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-pressed={p.slug === slug} aria-label={p.name}
                onClick={() => setSlug(p.slug)} onPointerEnter={(e) => e.pointerType === "mouse" && setSlug(p.slug)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSlug(p.slug); } }}>
                <circle r="26" className="hit" /><circle r="13" className="halo" /><circle r="5.500" className="dot" />
                <text x={side === "end" ? -13 : side === "start" ? 13 : 0} y={side === "middle" ? 27 : 5.500} textAnchor={side}>{p.name}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <ul className="map-chips" aria-label={t("Places")}>
        {places.map((p) => <li key={p.slug}><button type="button" className="chip" aria-pressed={p.slug === slug} onClick={() => setSlug(p.slug)}>{p.name}</button></li>)}
      </ul>
      <div className="map-card" aria-live="polite">
        <div className="map-pic">{now.photo ? <Image key={now.slug} src={now.photo.src} alt="" fill sizes="(max-width: 900px) 100vw, 380px" quality={60} placeholder="blur" blurDataURL={now.photo.blur} /> : <div className="contours" />}</div>
        <h3>{now.name}</h3><p>{now.line}</p>
        <Link href={`/destinations/${now.slug}`} className="link">{t("Explore {name}", { name: now.name })} <ArrowRight /></Link>
      </div>
    </div>
  );
}

/** A journey's stops joined in order; the line draws itself on arrival. */
export function RouteMap({ map, stops, label }: { map: MapData; stops: { slug: string; name: string }[]; label: string }) {
  const root = useRef<SVGSVGElement>(null);
  const pts = stops.filter((s) => map.points[s.slug]).map((s) => ({ ...s, xy: map.points[s.slug] }));
  const d = pts.map(({ xy: [x, y] }, i) => { if (!i) return `M${x} ${y}`; const [a, b] = pts[i - 1].xy; return `Q${(a + x) / 2} ${(b + y) / 2 - Math.hypot(x - a, y - b) * 0.2} ${x} ${y}`; }).join("");
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%" } });
      tl.fromTo(".route", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }).from(".pin", { autoAlpha: 0, stagger: 0.16, duration: 0.5 }, 0.15);
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <svg ref={root} viewBox={`0 0 ${map.width} ${map.height}`} className="route-map" role="img" aria-label={label}>
      <Shape map={map} />
      <path d={d} className="route" pathLength={1} />
      {pts.map(({ slug, name, xy }) => { const side = LEFT.has(slug) ? "end" : BELOW.has(slug) ? "middle" : "start"; return <g key={slug} className="pin on" transform={`translate(${xy.join(" ")})`}><circle r="7" className="dot" /><text x={side === "end" ? -14 : side === "start" ? 14 : 0} y={side === "middle" ? 31 : -6} textAnchor={side}>{name}</text></g>; })}
    </svg>
  );
}
