import type { Metadata } from "next";
import { Lightbox } from "@/components/site/Lightbox";
import Link from "@/components/site/Link";
import { Pending } from "@/components/site/Pending";
import { PhotoHero } from "@/components/site/PhotoHero";
import { Slot } from "@/components/site/Slot";
import { ArrowRight, Quote } from "@/components/site/icons";
import { SITE } from "@/lib/site";
import { gallerySlots, slot } from "@/lib/slots";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/about/memories", title: "Visitors’ Memories", description: "Moments to remember in Bhutan, from Tiger’s Nest to mountain passes, and a place for our guests’ own photographs." });
}

const MOMENTS = [
  { shot: "momentTigersNest", href: "/destinations/paro", title: "Tiger’s Nest", text: "The walk up through the forest, and the first clear view of the monastery on its cliff." },
  { shot: "momentPunakha", href: "/destinations/punakha", title: "Punakha Dzong", text: "White walls and carved timber, standing where two rivers meet." },
  { shot: "momentFestival", href: "/festivals", title: "Festivals", text: "Masked dances, bright silk and whole valleys gathered in one courtyard." },
  { shot: "momentPass", href: "/trekking", title: "Mountain passes", text: "Prayer flags, cold air and, on a clear day, the high Himalayas." },
  { shot: "momentFood", href: "/experiences#bhutanese-cooking-class", title: "Local food", text: "Red rice, ema datshi and a place at the table." },
  { shot: "momentMonastery", href: "/experiences#monastery-meditation", title: "Monasteries", text: "Butter lamps, low chanting and time to sit quietly." },
] as const;

export default async function Page() {
  const t = await getT();
  const [hero, photos, ...moments] = await Promise.all([slot("memoriesHero"), gallerySlots(), ...MOMENTS.map((m) => slot(m.shot))]);
  const { email } = SITE.contact;
  return (
    <>
      <PhotoHero title="Visitors’ Memories" lead="A journey ends, but the memories stay. This page is for the moments our guests carry home from Bhutan." shot={hero} />

      <section className="section wrap">
        <div className="head"><h2 data-reveal>{t("Moments to Remember in Bhutan")}</h2><p className="lead soft" data-reveal>{t("Some are famous, some are small. These are six to look forward to.")}</p></div>
        <ul className="moments">{MOMENTS.map((m, i) => <li key={m.title} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}><article className="pic-card"><Slot shot={moments[i]} alt="" sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw" /><h3><Link href={m.href}>{t(m.title)}</Link></h3><p>{t(m.text)}</p></article></li>)}</ul>
      </section>

      <section className="section deep"><div className="wrap">
        <div className="head"><h2 data-reveal>{t("Through our visitors’ eyes")}</h2><p className="lead soft" data-reveal>{t("Select a photograph to see it larger.")}</p></div>
        <Lightbox photos={photos} />
      </div></section>

      <section className="section wrap">
        <div className="head"><h2 data-reveal>{t("Guest Stories")}</h2><p className="lead soft" data-reveal>{t("We are gathering stories from our guests, in their own words.")}</p></div>
        <ul className="stories">{["A story from the trail", "A story from a festival", "A story from the table"].map((s, i) => <li key={s} data-reveal style={{ "--i": i } as React.CSSProperties}><Quote /><h3>{t(s)}</h3><p>{t("Coming soon")}</p></li>)}</ul>
      </section>

      <section className="section night share"><div className="contours" /><div className="wrap">
        <h2 data-reveal>{t("Share your memory")}</h2>
        <p className="lead soft" data-reveal>{t("Travelled with us? Send a photograph or a few lines about a moment you still think about, and tell us whether we may show it here.")}</p>
        {email ? <a href={`mailto:${email}?subject=${encodeURIComponent(t("Share your memory"))}`} className="btn light">{t("Share your memory")} <ArrowRight /></a> : <><Link href="/about#contact" className="btn light">{t("Share your memory")} <ArrowRight /></Link><Pending what="The email address where guests can send their memories" file="business-details.md" /></>}
      </div></section>
    </>
  );
}
