import type { Metadata } from "next";
import { JourneyCard } from "@/components/journey/JourneyCard";
import { Closing } from "@/components/site/Closing";
import { PhotoHero } from "@/components/site/PhotoHero";
import { journeys, treks, wildlife } from "@/lib/content";
import { media } from "@/lib/media";
import { summary } from "@/lib/summary";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/trekking", title: "Trekking in Bhutan", description: "Compare Bhutan’s main treks by length, difficulty and high point, from Bumdra and the Druk Path to Jomolhari and the Snowman." });
}

export default async function Page() {
  const t = await getT();
  const known = treks.treks.filter((r) => r.highPoint).sort((a, b) => a.highPoint! - b.highPoint!);
  return (
    <>
      <PhotoHero short title="Trekking" lead="Six routes, from one night above Paro to weeks across the far north. Every trek goes with a licensed trekking guide." image={media("gallery-countryside-mountains")} />
      <section className="section wrap">
        <div className="head"><h2 data-reveal>{t("How high each one goes")}</h2><p className="lead soft" data-reveal>{t("Indicative high points. The exact figure depends on the route sheet for your dates.")}</p></div>
        <ol className="peaks">
          {[{ name: "Paro valley", highPoint: 2280, slug: "paro" }, ...known].map((r) => <li key={r.slug} style={{ "--h": (r.highPoint! - 1700) / 3700 } as React.CSSProperties} data-reveal><span className="bar" /><strong>{t("{n} m", { n: r.highPoint!.toLocaleString("en") })}</strong><span>{t(r.name)}</span></li>)}
        </ol>
      </section>
      <section className="section night"><div className="contours" /><div className="wrap" style={{ position: "relative" }}>
        <h2 data-reveal style={{ marginBottom: "2.5rem" }}>{t("The routes")}</h2>
        <ul className="rows">{treks.treks.map((r) => <li key={r.slug} data-reveal><h3>{t(r.name)}</h3><div><p>{t(r.notes.replace(/[.;]?$/, "."))}</p><p className="meta"><span>{t(r.duration.split(";")[0])}</span><span>{t(r.difficulty)}</span><span>{t(r.highPointText.replace(/(\d)m\b/, "$1 m"))}</span></p></div></li>)}</ul>
      </div></section>
      <section className="section wrap"><h2 data-reveal style={{ marginBottom: "2.5rem" }}>{t("Trekking journeys")}</h2><div className="card-grid">{journeys.filter((j) => j.styles.includes("Trekking")).map((j) => <JourneyCard key={j.slug} j={summary(j, t)} />)}</div></section>
      <section className="section deep"><div className="wrap split">
        <div><h2 data-reveal>{t("Before you commit")}</h2><ul className="ticks" style={{ marginTop: "1.4rem" }}>{treks.checklist.map((c) => <li key={c}>{t(c)}</li>)}</ul></div>
        <div><h2 data-reveal>{t("Where the wild things are")}</h2><ul className="stack">{wildlife.areas.slice(0, 6).map((a) => <li key={a.name}><h3>{t(a.name)}</h3><p className="soft">{t.s(a.text)} {t.s(a.region)}</p></li>)}</ul></div>
      </div></section>
      <Closing title="Tell us how high you have been." text="Your altitude experience and fitness decide the route. Start there and we can suggest the right one." image="extra-image-parot1" />
    </>
  );
}
