"use client";

import Image from "next/image";
import Link from "@/components/site/Link";
import { useState, ViewTransition, type CSSProperties } from "react";
import type { Media } from "@/lib/media";
import { ArrowLeft, ArrowRight } from "@/components/site/icons";
import { useDeck } from "./useDeck";
import { useT } from "@/i18n/client";

export type FanCard = { slug: string; title: string; line: string; daysLabel: string; styles: string[]; image: Media };

function Hand({ cards }: { cards: FanCard[] }) {
  const t = useT();
  const { active, setActive, go, offset, bind } = useDeck(cards.length, Math.floor((cards.length - 1) / 2));
  const now = cards[active];
  return (
    <>
      <div className="fan-stage" {...bind}>
        {cards.map((c, i) => {
          const d = offset(i), on = d === 0;
          const pic = <div className="fan-pic"><Image src={c.image.src} alt={on ? c.image.alt : ""} fill sizes="(max-width: 700px) 66vw, 340px" quality={60} placeholder="blur" blurDataURL={c.image.blur} draggable={false} /></div>;
          return (
            <article key={c.slug} className={`fan-card${on ? " on" : ""}`} aria-hidden={!on} data-far={Math.abs(d) > 3 || undefined} style={{ "--d": d, "--a": Math.abs(d) } as CSSProperties}>
              {on ? <ViewTransition name={`journey-${c.slug}`} share="morph" default="none">{pic}</ViewTransition> : pic}
              <div className="fan-label"><span>{c.daysLabel}</span><h3>{c.title}</h3></div>
              {on ? <Link className="flow-hit" href={`/journeys/${c.slug}`}><span className="vh">{t("See {name}", { name: c.title })}</span></Link>
                : <button type="button" tabIndex={-1} className="flow-hit" onClick={() => setActive(i)}><span className="vh">{t("Show {name}", { name: c.title })}</span></button>}
            </article>
          );
        })}
      </div>
      <div className="fan-foot">
        <button type="button" className="icon-btn" aria-label={t("Previous journey")} onClick={() => go(-1)}><ArrowLeft /></button>
        <p aria-live="polite">{now.line}</p>
        <button type="button" className="icon-btn" aria-label={t("Next journey")} onClick={() => go(1)}><ArrowRight /></button>
      </div>
    </>
  );
}

export function Fan({ cards, groups }: { cards: FanCard[]; groups: { id: string; label: string }[] }) {
  const t = useT();
  const [group, setGroup] = useState(groups[0].id);
  return (
    <div className="fan">
      <div className="chips fan-tabs" role="group" aria-label={t("Kind of journey")}>
        {groups.map(({ id: g, label }) => <button key={g} type="button" className="chip" aria-pressed={g === group} onClick={() => setGroup(g)}>{label}</button>)}
      </div>
      <Hand key={group} cards={cards.filter((c) => c.styles.includes(group)).slice(0, 9)} />
    </div>
  );
}
