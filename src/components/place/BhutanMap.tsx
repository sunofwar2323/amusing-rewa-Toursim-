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
import { alongRoute, placeLabels, routePath, viewOf, type MapData } from "@/lib/map";
import { Satellite } from "./Satellite";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type MapPlace = { slug: string; name: string; region: string; line: string; photo: Media | null };

/** Choose a place on the map; its card opens alongside. */
export function BhutanMap({ map, places }: { map: MapData; places: MapPlace[] }) {
  const t = useT();
  const [slug, setSlug] = useState("punakha");
  const now = places.find((p) => p.slug === slug) ?? places[0];
  const view = { x: 0, y: 0, w: map.width, h: map.height };
  const pins = places.filter((p) => map.points[p.slug]).map((p) => ({ ...p, xy: map.points[p.slug] }));
  const labels = placeLabels(pins, view, 17, 7);
  return (
    <div className="map">
      <div className="map-canvas">
        <Satellite map={map} view={view} share={[92, 62]} credit="link">
          <svg viewBox={`0 0 ${map.width} ${map.height}`} role="group" aria-label={t("Map of Bhutan with places to visit")}>
            {pins.map((p, i) => (
              <g key={p.slug} className={`pin${p.slug === slug ? " on" : ""}`} transform={`translate(${p.xy.join(" ")})`} role="button" tabIndex={0} aria-pressed={p.slug === slug} aria-label={p.name}
                onClick={() => setSlug(p.slug)} onPointerEnter={(e) => e.pointerType === "mouse" && setSlug(p.slug)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSlug(p.slug); } }}>
                <circle r="26" className="hit" /><circle r="13" className="halo" /><circle r="5.500" className="dot" />
                <text x={labels[i].x - p.xy[0]} y={labels[i].y - p.xy[1]} textAnchor={labels[i].anchor}>{p.name}</text>
              </g>
            ))}
          </svg>
        </Satellite>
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
  const root = useRef<HTMLDivElement>(null);
  const pts = stops.filter((s) => map.points[s.slug]).map((s) => ({ ...s, xy: map.points[s.slug] }));
  // a place visited twice gets one dot and one name
  const pins = pts.filter((p, i) => pts.findIndex((q) => q.slug === p.slug) === i);
  const view = viewOf(map, pts.map((p) => p.xy), 1.66, 520), k = view.w / 1000, d = routePath(pts.map((p) => p.xy)), line = alongRoute(pts.map((p) => p.xy));
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%" } });
      tl.fromTo(".route", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }).from(".pin", { autoAlpha: 0, stagger: 0.16, duration: 0.5 }, 0.15);
    });
    return () => mm.revert();
  }, { scope: root });
  if (!pts.length) return null;
  return (
    <div ref={root}>
      <Satellite map={map} view={view} share={[92, 48]} credit="link" className="route-map">
        <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} role="img" aria-label={label}>
          <path d={d} className="route case" pathLength={1} strokeWidth={9 * k} /><path d={d} className="route" pathLength={1} strokeWidth={4.5 * k} />
          {pins.map((p) => <g key={p.slug} className="pin on" transform={`translate(${p.xy.join(" ")})`} strokeWidth={3 * k}><circle r={8 * k} className="dot" /></g>)}
          {/* names are laid out twice: larger letters and only those that fit on a phone */}
          {([["large", 25], ["small", 40]] as const).map(([when, size]) => (
            <g key={when} className={`names ${when}`} fontSize={size * k} strokeWidth={size * k * 0.24}>
              {placeLabels(pins, view, size * k, 10 * k, line).map((l, i) => (when === "large" || l.clear) && <text key={pins[i].slug} x={l.x} y={l.y} textAnchor={l.anchor}>{pins[i].name}</text>)}
            </g>
          ))}
        </svg>
      </Satellite>
    </div>
  );
}
