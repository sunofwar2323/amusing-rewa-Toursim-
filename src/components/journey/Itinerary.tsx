"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/site/Link";
import type { Media } from "@/lib/media";
import { Photo } from "@/components/site/Photo";
import { Satellite } from "@/components/place/Satellite";
import { alongRoute, placeLabels, routePath, viewOf, type MapData } from "@/lib/map";
import { useT } from "@/i18n/client";

export type ItineraryDay = { from: number; to: number; title: string; text: string; overnight: string | null; place: string | null; placeName: string | null; elevation: number | null; stops: { name: string; text: string; destination: string }[] };

/** Days on the right; on the left a photograph and a satellite map that follow the day being read. */
export function Itinerary({ days, photos, map }: { days: ItineraryDay[]; photos: { place: string; media: Media }[]; map: MapData }) {
  const t = useT();
  const list = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const seen = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.n)); }, { rootMargin: "-42% 0px -52% 0px" });
    list.current!.querySelectorAll("li[data-n]").forEach((li) => seen.observe(li));
    return () => seen.disconnect();
  }, []);

  const high = days.map((d) => d.elevation);
  const profile = days.length > 2 && high.every((h) => h !== null);
  const min = Math.min(...(high as number[])), max = Math.max(...(high as number[]));
  const pt = (i: number) => [16 + (i / (days.length - 1)) * 368, 40 - ((high[i]! - min) / Math.max(1, max - min)) * 28] as const;
  const day = days[on];
  const shown = photos.some((p) => p.place === day.place) ? day.place : photos[0]?.place;

  // each day's position; a day without a named place stays where the last one ended
  const known = days.map((d) => (d.place && map.points[d.place] ? d.place : null)), first = known.find((p) => p !== null);
  const at = known.map((_, n) => known.slice(0, n + 1).findLast((p) => p !== null) ?? first);
  const legs = (to: number) => at.slice(0, to + 1).filter((p, n, all) => p && p !== all[n - 1]).map((p) => map.points[p!]);
  const here = at[on], view = first ? viewOf(map, legs(days.length - 1), 2, 340) : null, k = view ? view.w / 1000 : 1;
  const name = here && days.find((d) => d.place === here)?.placeName;
  const label = view && here && name ? placeLabels([{ name, xy: map.points[here] }], { ...view, h: view.h * (profile ? 0.72 : 1) }, 40 * k, 17 * k, alongRoute(legs(on)))[0] : null;

  return (
    <div className="itin">
      <aside className="itin-side" aria-hidden="true">
        <div className="itin-photo">
          {photos.map((p) => <div key={p.place} className={p.place === shown ? "on" : ""}><Photo media={p.media} alt="" fill sizes="(max-width: 860px) 100vw, 38vw" /></div>)}
          {day.placeName && <p>{day.placeName}{day.elevation && <span>{t("{n} m", { n: day.elevation.toLocaleString("en") })}</span>}</p>}
        </div>
        {view && here && (
          <Satellite map={map} view={view} share={[92, 38]} credit="text" className="itin-map" overlay={profile && (
            <svg viewBox="0 0 400 64" className="itin-line">
              <polyline points={days.map((_, i) => pt(i).join(",")).join(" ")} className="off" />
              <polyline points={days.slice(0, on + 1).map((_, i) => pt(i).join(",")).join(" ")} className="lit" />
              {days.map((d, i) => <g key={d.from} className={i <= on ? "lit" : ""}><circle cx={pt(i)[0]} cy={pt(i)[1]} r={i === on ? 5 : 3} />{(days.length < 13 || i === on) && <text x={pt(i)[0]} y={59}>{d.from}</text>}</g>)}
            </svg>
          )}>
            <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}>
              <path d={routePath(legs(days.length - 1))} className="way" strokeWidth={5 * k} />
              <path d={routePath(legs(on))} className="route case" strokeWidth={13 * k} /><path d={routePath(legs(on))} className="route" strokeWidth={7 * k} />
              {[...new Set(at)].map((p) => p && <g key={p} className={`pin${legs(on).includes(map.points[p]) ? " on" : ""}`} transform={`translate(${map.points[p].join(" ")})`} strokeWidth={4 * k}>{p === here && <circle r={26 * k} className="pulse" strokeWidth={0} />}<circle r={(p === here ? 14 : 9) * k} className="dot" /></g>)}
              {label && <g className="names" fontSize={40 * k} strokeWidth={10 * k}><text x={label.x} y={label.y} textAnchor={label.anchor}>{name}</text></g>}
            </svg>
          </Satellite>
        )}
      </aside>
      <ol className="itin-days" ref={list}>
        {days.map((d, i) => (
          <li key={d.from} data-n={i} className={i === on ? "on" : ""}>
            <p className="day">{d.to > d.from ? t("Days {from}–{to}", { from: d.from, to: d.to }) : t("Day {n}", { n: d.from })}</p>
            <h3>{d.title}</h3>
            {d.text && <p>{d.text}</p>}
            {d.stops.length > 0 && (
              <ul className="stops">
                {d.stops.map((s) => <li key={s.name}><Link href={`/destinations/${s.destination}`}>{s.name}</Link><span>{s.text}</span></li>)}
              </ul>
            )}
            {d.overnight && <p className="night-at">{t("Overnight in {place}", { place: d.overnight })}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
