"use client";

import Image from "next/image";
import Link from "@/components/site/Link";
import { ViewTransition, type CSSProperties } from "react";
import type { Media } from "@/lib/media";
import { ArrowLeft, ArrowRight } from "@/components/site/icons";
import { useDeck } from "./useDeck";
import { useT } from "@/i18n/client";

export type Place = { slug: string; name: string; region: string; line: string; elevation: number | null; tall: Media };

export function Coverflow({ places }: { places: Place[] }) {
  const t = useT();
  const { active, setActive, go, offset, bind } = useDeck(places.length);
  const now = places[active];
  return (
    <div className="flow" role="group" aria-roledescription={t("carousel")} aria-label={t("Destinations")}>
      <div className="flow-back" aria-hidden="true">
        {places.map((p, i) => <Image key={p.slug} src={p.tall.src} alt="" fill sizes="30vw" quality={60} className={i === active ? "on" : ""} />)}
      </div>
      <div className="flow-stage" {...bind}>
        {places.map((p, i) => {
          const d = offset(i), on = d === 0;
          const pic = <div className="flow-pic"><Image src={p.tall.src} alt={on ? p.tall.alt : ""} fill sizes="(max-width: 700px) 74vw, 420px" quality={60} placeholder="blur" blurDataURL={p.tall.blur} draggable={false} /></div>;
          return (
            <article key={p.slug} className={`flow-card${on ? " on" : ""}`} style={{ "--d": d, "--a": Math.abs(d), "--s": Math.sign(d) } as CSSProperties} aria-hidden={!on} data-far={Math.abs(d) > 2 || undefined}>
              {on ? <ViewTransition name={`place-${p.slug}`} share="morph" default="none">{pic}</ViewTransition> : pic}
              <div className="flow-text">
                <h3>{p.name}</h3>
                <p>{p.line}</p>
                <dl>
                  <div><dt>{t("Region")}</dt><dd>{p.region}</dd></div>
                  {p.elevation && <div><dt>{t("Altitude")}</dt><dd>{t("{n} m", { n: p.elevation.toLocaleString("en") })}</dd></div>}
                </dl>
              </div>
              {on ? <Link href={`/destinations/${p.slug}`} className="flow-hit"><span className="vh">{t("Explore {name}", { name: p.name })}</span></Link>
                : <button type="button" tabIndex={-1} className="flow-hit" onClick={() => setActive(i)}><span className="vh">{t("Show {name}", { name: p.name })}</span></button>}
            </article>
          );
        })}
      </div>
      <div className="flow-bar">
        <button type="button" className="icon-btn" aria-label={t("Previous destination")} onClick={() => go(-1)}><ArrowLeft /></button>
        <div className="flow-now" aria-live="polite"><strong>{now.name}</strong><span>{t("{n} of {total}", { n: active + 1, total: places.length })}</span></div>
        <button type="button" className="icon-btn" aria-label={t("Next destination")} onClick={() => go(1)}><ArrowRight /></button>
      </div>
    </div>
  );
}
