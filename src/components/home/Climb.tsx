"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import type { Media } from "@/lib/media";
import { Photo } from "@/components/site/Photo";
import { useT } from "@/i18n/client";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type ClimbStep = { title: string; text: string; image: Media; position?: string };
type Props = { steps: ClimbStep[]; from: number; to: number };

// ridge drawn on a 1000 x 200 field; one point per step
const RIDGE: [number, number][] = [[60, 176], [180, 150], [250, 158], [360, 112], [430, 122], [600, 66], [690, 92], [900, 18]];
const MARKS = [0, 3, 5, 7];
const path = "M" + RIDGE.map((p) => p.join(" ")).join("L");

/** The walk to Taktsang, told while scrolling: altitude, ridge line and photograph move together. */
export function Climb({ steps, from, to }: Props) {
  const t = useT();
  const root = useRef<HTMLDivElement>(null), alt = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  useGSAP(() => {
    const line = root.current!.querySelector<SVGPathElement>(".ridge-on")!, dot = root.current!.querySelector<SVGCircleElement>(".ridge-dot")!;
    const total = line.getTotalLength();
    const set = (p: number) => {
      const q = line.getPointAtLength(total * p);
      line.style.strokeDashoffset = String(total * (1 - p));
      dot.setAttribute("cx", String(q.x)); dot.setAttribute("cy", String(q.y));
      const lo = RIDGE[0][1], hi = RIDGE[RIDGE.length - 1][1];
      alt.current!.textContent = Math.round(from + ((lo - q.y) / (lo - hi)) * (to - from)).toLocaleString("en");
      setStep(MARKS.reduce((s, m, i) => (q.x >= RIDGE[m][0] - 14 ? i : s), 0));
    };
    line.style.strokeDasharray = String(total); set(0);
    ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom bottom", onUpdate: (s) => set(Math.min(1, s.progress * 1.12)) });
  }, { scope: root });

  return (
    <section className="climb night" ref={root} style={{ height: `${steps.length * 95}svh` }}>
      <div className="climb-stage">
        <div className="contours" />
        <div className="wrap climb-grid">
          <div className="climb-photos" aria-hidden="true">
            {steps.map((s, i) => <div key={s.title} className={i <= step ? "on" : ""}><Photo media={s.image} alt="" sizes="(max-width: 860px) 100vw, 46vw" fill position={s.position} /></div>)}
          </div>
          <div className="climb-text">
            <h2>{t("The climb to Tiger’s Nest")}</h2>
            <p className="climb-alt" aria-hidden="true"><span ref={alt}>{from.toLocaleString("en")}</span>{" "}{t("m")}</p>
            <ol>
              {steps.map((s, i) => <li key={s.title} className={i === step ? "on" : i < step ? "past" : ""}><h3>{s.title}</h3><p>{s.text}</p></li>)}
            </ol>
          </div>
        </div>
        <svg className="ridge" viewBox="0 0 1000 200" aria-hidden="true">
          <path d={path} className="ridge-off" /><path d={path} className="ridge-on" />
          {MARKS.map((m, i) => <text key={m} x={RIDGE[m][0]} y={RIDGE[m][1] - 16} className={i <= step ? "on" : ""}>{i + 1}</text>)}
          <circle className="ridge-dot" r="6" />
        </svg>
      </div>
    </section>
  );
}
