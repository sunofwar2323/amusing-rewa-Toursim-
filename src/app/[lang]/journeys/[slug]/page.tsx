import type { Metadata } from "next";
import Link from "@/components/site/Link";
import { notFound } from "next/navigation";
import { Itinerary } from "@/components/journey/Itinerary";
import { JourneyCard } from "@/components/journey/JourneyCard";
import { RouteMap } from "@/components/place/BhutanMap";
import { ArrowDown, ArrowRight } from "@/components/site/icons";
import { JsonLd } from "@/components/site/JsonLd";
import { PhotoHero } from "@/components/site/PhotoHero";
import { destinationBy, inclusions, journeyBy, journeys, map, relatedJourneys, treks } from "@/lib/content";
import { placeMedia } from "@/lib/media";
import { SITE } from "@/lib/site";
import { summary } from "@/lib/summary";
import { pageMeta } from "@/i18n/meta";
import { localPath } from "@/i18n/locales";
import { getT } from "@/i18n/server";

export const generateStaticParams = () => journeys.map((j) => ({ slug: j.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/journeys/[slug]">): Promise<Metadata> {
  const j = journeyBy((await params).slug);
  if (!j) return {};
  const t = await getT();
  const description = t.lang === "en" ? `${j.line} ${j.overview}`.slice(0, 158).replace(/\s\S*$/, "").replace(/[,;.]$/, "") + "." : `${t(j.line)}${t(j.overview)}`.slice(0, 110).replace(/[、，。][^、，。]*$/, "") + "。";
  return pageMeta({ path: `/journeys/${j.slug}`, title: t.list([j.title, j.daysLabel]), description, image: j.image });
}

export default async function Page({ params }: PageProps<"/[lang]/journeys/[slug]">) {
  const t = await getT();
  const j = journeyBy((await params).slug);
  if (!j) notFound();
  const trek = j.styles.includes("Trekking") ? treks.treks.find((r) => j.title.toLowerCase().startsWith(r.name.toLowerCase())) : undefined;
  const stops = j.places.map((slug) => ({ slug, name: t(destinationBy(slug)?.name ?? slug) }));
  const days = j.plan.map((d) => ({ ...d, title: t(d.title), text: t(d.text), overnight: d.overnight && t(d.overnight), stops: d.stops.map((s) => ({ ...s, name: t(s.name), text: t(s.text) })), placeName: d.place ? t(destinationBy(d.place)?.name ?? "") || null : null, elevation: d.place ? destinationBy(d.place)?.elevation ?? null : null }));
  const photos = [...new Set(days.map((d) => d.place).filter((p) => p !== null))].flatMap((place) => { const m = placeMedia(place, "tall"); return m ? [{ place, media: m }] : []; });
  if (!photos.length) photos.push({ place: "", media: j.tall });
  const facts = [
    ["Length", j.daysLabel], ["Route", stops.length ? (stops.length > 6 ? t("{from} to {to}, {n} stops", { from: stops[0].name, to: stops.at(-1)!.name, n: stops.length }) : t.list(stops.map((s) => s.name))) : "Northern Bhutan"],
    ["Effort", j.difficulty || (j.plan.some((d) => /Tiger/.test(d.title + d.text)) ? "Gentle, with one steep hike" : "")], ["Season", j.season], ["High point", trek?.highPoint ? trek.highPointText : ""], ["Price", "On request, itemised for your dates"],
  ].filter(([, v]) => v).map(([k, v]) => [k, v.replace(/(\d)m\b/g, "$1 m").replace(/\.$/, "")]);

  return (
    <>
      <PhotoHero title={j.title} lead={j.line} image={j.image} morph={`journey-${j.slug}`} crumbs={[{ href: "/", label: "Home" }, { href: "/journeys", label: "Journeys" }]}>
        <div className="btn-row">
          <Link href={`/plan?journey=${j.slug}`} className="btn light">{t("Ask about this journey")} <ArrowRight /></Link>
          {days.length > 0 && <a href="#days" className="btn line">{t("Day by day")} <ArrowDown /></a>}
        </div>
      </PhotoHero>
      <div className="wrap"><dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl></div>

      <section className="section wrap split">
        <div>
          <h2 data-reveal>{t("The route")}</h2>
          <div className="prose" style={{ marginTop: "1.6rem" }} data-reveal>
            <p>{t(j.overview || j.line)}</p>
            {j.requirements && <p>{t("You will need: {list}", { list: t.lc(j.requirements) })}</p>}
          </div>
          {j.highlights.length > 0 && <ul className="ticks" style={{ marginTop: "1.6rem" }}>{j.highlights.map((h) => <li key={h}>{t(h)}</li>)}</ul>}
        </div>
        {stops.length > 0 && <RouteMap map={map} stops={stops} label={t("Map of the route: {places}", { places: t.list(stops.map((s) => s.name)) })} />}
      </section>

      <section className="section deep" id="days">
        <div className="wrap">
          <div className="head"><h2 data-reveal>{t("Day by day")}</h2><p className="lead soft" data-reveal>{t("Mountain roads, weather and opening hours can change the order. Drive times are approximate.")}</p></div>
          {days.length ? <Itinerary days={days} photos={photos} map={map} /> : (
            <div className="split">
              <p className="prose">{t("This route is not fixed in advance. Camps, stages, weather alternatives and the evacuation plan are set out with a licensed trekking specialist for your dates and experience.")}</p>
              <ul className="ticks">{treks.checklist.map((c) => <li key={c}>{t(c)}</li>)}</ul>
            </div>
          )}
        </div>
      </section>

      <section className="section wrap">
        <div className="head"><h2 data-reveal>{t("What a quotation covers")}</h2><p className="lead soft" data-reveal>{t("Inclusions are agreed in writing for each trip. These are the lines to expect, and the ones usually left out.")}</p></div>
        <div className="split">
          <div><h3>{t("Can be included")}</h3><ul className="ticks" style={{ marginTop: "0.8rem" }}>{inclusions.inclusions.filter((x) => trek || !/[Tt]rekking permits/.test(x)).map((x) => <li key={x}>{t(x)}</li>)}</ul></div>
          <div><h3>{t("Usually extra")}</h3><ul className="ticks dash" style={{ marginTop: "0.8rem" }}>{inclusions.exclusions.filter((x) => trek || !/trekking clothing/.test(x)).map((x) => <li key={x}>{t(x)}</li>)}</ul></div>
        </div>
        <div className="btn-row" style={{ marginTop: "2.5rem" }}><Link href={`/plan?journey=${j.slug}`} className="btn">{t("Ask for a quotation")} <ArrowRight /></Link><Link href="/travel-guide/visa-and-fees" className="link">{t("Visa and government fees")}</Link></div>
      </section>

      <section className="section deep"><div className="wrap"><h2 style={{ marginBottom: "2.5rem" }} data-reveal>{t("Close to this one")}</h2><div className="card-grid">{relatedJourneys(j).map((r) => <JourneyCard key={r.slug} j={summary(r, t)} />)}</div></div></section>
      <JsonLd data={{ "@type": "TouristTrip", name: t.list([j.title, "Bhutan"]), description: t(j.overview || j.line), url: SITE.url + localPath(t.lang, `/journeys/${j.slug}`), image: SITE.url + j.image.src, touristType: j.styles.map((s) => t(s)), provider: { "@type": "TravelAgency", name: SITE.name, url: SITE.url }, ...(days.length && { itinerary: { "@type": "ItemList", numberOfItems: days.length, itemListElement: days.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title })) } }) }} />
    </>
  );
}
