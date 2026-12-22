"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/site/Link";
import type { Media } from "@/lib/media";
import { Photo } from "@/components/site/Photo";
import { useT } from "@/i18n/client";

export type ItineraryDay = { from: number; to: number; title: string; text: string; overnight: string | null; place: string | null; placeName: string | null; elevation: number | null; stops: { name: string; text: string; destination: string }[] };

/** Days on the right; on the left a photograph and altitude line that follow the day being read. */
export function Itinerary({ days, photos }: { days: ItineraryDay[]; photos: { place: string; media: Media }[] }) {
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
  const pt = (i: number) => [24 + (i / (days.length - 1)) * 352, 92 - ((high[i]! - min) / Math.max(1, max - min)) * 58] as const;
  const day = days[on];
  const shown = photos.some((p) => p.place === day.place) ? day.place : photos[0]?.place;

  return (
    <div className="itin">
      <aside className="itin-side" aria-hidden="true">
        <div className="itin-photo">
          {photos.map((p) => <div key={p.place} className={p.place === shown ? "on" : ""}><Photo media={p.media} alt="" fill sizes="(max-width: 860px) 100vw, 38vw" /></div>)}
          {day.placeName && <p>{day.placeName}{day.elevation && <span>{t("{n} m", { n: day.elevation.toLocaleString("en") })}</span>}</p>}
        </div>
        {profile && (
          <svg viewBox="0 0 400 118" className="itin-line">
            <polyline points={days.map((_, i) => pt(i).join(",")).join(" ")} className="off" />
            <polyline points={days.slice(0, on + 1).map((_, i) => pt(i).join(",")).join(" ")} className="lit" />
            {days.map((d, i) => <g key={d.from} className={i <= on ? "lit" : ""}><circle cx={pt(i)[0]} cy={pt(i)[1]} r={i === on ? 6 : 3.5} />{(days.length < 13 || i === on) && <text x={pt(i)[0]} y={114}>{d.from}</text>}</g>)}
          </svg>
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
