"use client";

import { startTransition, useState } from "react";
import { JourneyCard, type JourneySummary } from "./JourneyCard";
import { useT } from "@/i18n/client";

const LENGTHS = [
  { label: "Any length", test: () => true }, { label: "Up to 5 days", test: (d: number) => d <= 5 }, { label: "6 to 9 days", test: (d: number) => d >= 6 && d <= 9 },
  { label: "10 to 14 days", test: (d: number) => d >= 10 && d <= 14 }, { label: "Longer", test: (d: number) => d > 14 },
];

export function JourneyBrowser({ journeys, styles }: { journeys: JourneySummary[]; styles: { id: string; label: string }[] }) {
  const t = useT();
  const [style, setStyle] = useState<string | null>(null);
  const [length, setLength] = useState(0);
  const shown = journeys.filter((j) => (!style || j.styles.includes(style)) && LENGTHS[length].test(j.days));
  const reset = () => { setStyle(null); setLength(0); };
  return (
    <>
      <div className="filters">
        <div className="chips" role="group" aria-label={t("Kind of journey")}>
          {[{ id: null, label: t("All") }, ...styles].map(({ id: s, label }) => <button key={s ?? "all"} type="button" className="chip" aria-pressed={style === s} onClick={() => startTransition(() => setStyle(s))}>{label}</button>)}
        </div>
        <label className="select"><span className="vh">{t("Length")}</span><select value={length} onChange={(e) => setLength(Number(e.target.value))}>{LENGTHS.map((l, i) => <option key={l.label} value={i}>{t(l.label)}</option>)}</select></label>
      </div>
      <p className="count" aria-live="polite">{shown.length === 1 ? t("1 journey") : t("{n} journeys", { n: shown.length })}</p>
      {shown.length ? <div className="card-grid">{shown.map((j) => <JourneyCard key={j.slug} j={j} />)}</div>
        : <div className="empty"><p>{t("No journey matches both choices yet.")}</p><button type="button" className="btn" onClick={reset}>{t("Show all journeys")}</button></div>}
    </>
  );
}
