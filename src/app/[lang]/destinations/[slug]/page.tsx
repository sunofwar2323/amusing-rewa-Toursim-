import type { Metadata } from "next";
import Link from "@/components/site/Link";
import { notFound } from "next/navigation";
import { JourneyCard } from "@/components/journey/JourneyCard";
import { DestinationCard } from "@/components/place/DestinationCard";
import { ArrowRight } from "@/components/site/icons";
import { JsonLd } from "@/components/site/JsonLd";
import { Pending } from "@/components/site/Pending";
import { PhotoHero } from "@/components/site/PhotoHero";
import { destinationBy, destinations, journeysThrough } from "@/lib/content";
import { SITE } from "@/lib/site";
import { summary } from "@/lib/summary";
import { pageMeta } from "@/i18n/meta";
import { localPath } from "@/i18n/locales";
import { getT } from "@/i18n/server";

export const generateStaticParams = () => destinations.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/destinations/[slug]">): Promise<Metadata> {
  const d = destinationBy((await params).slug);
  if (!d) return {};
  const t = await getT();
  return pageMeta({ path: `/destinations/${d.slug}`, title: t.list([d.name, d.region]), description: d.summary, image: d.wide });
}

export default async function Page({ params }: PageProps<"/[lang]/destinations/[slug]">) {
  const t = await getT();
  const d = destinationBy((await params).slug);
  if (!d) notFound();
  const through = journeysThrough(d.slug), near = destinations.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 4);
  const facts = [["Region", d.region], ["Altitude", d.elevation ? t("About {n} m", { n: d.elevation.toLocaleString("en") }) : ""], ["How long", d.stay.replace(/\.$/, "")], ["Getting there", d.gettingThere]].filter(([, v]) => v);
  const story = [...d.history, ...d.today];
  return (
    <>
      <PhotoHero title={d.name} lead={d.summary} image={d.wide} morph={`place-${d.slug}`} crumbs={[{ href: "/", label: "Home" }, { href: "/destinations", label: "Destinations" }]}>
        {through.length > 0 && <div className="btn-row"><a href="#journeys" className="btn light">{through.length === 1 ? t("1 journey stops here") : t("{n} journeys stop here", { n: through.length })} <ArrowRight /></a></div>}
      </PhotoHero>
      <div className="wrap"><dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl>
        {d.wide?.credit && <p className="photo-by"><a href={d.wide.credit.source}>{t("Photo: {name}", { name: d.wide.credit.by })}</a>, <a href={d.wide.credit.licenceUrl}>{d.wide.credit.licence}</a></p>}
      </div>

      {story.length > 0 && (
        <section className="section wrap split wide-right">
          <h2 className="sticky" data-reveal>{t("Then and now")}</h2>
          <div className="prose">{story.map((p) => <p key={p} data-reveal>{t(p)}</p>)}</div>
        </section>
      )}
      {d.places.length > 0 ? (
        <section className="section night">
          <div className="contours" />
          <div className="wrap" style={{ position: "relative" }}>
            <h2 data-reveal style={{ marginBottom: "2.5rem" }}>{t("Places to visit")}</h2>
            <ul className="rows">{d.places.map((p) => <li key={p.name} data-reveal><h3>{t(p.name)}</h3><p>{t(p.text)}</p></li>)}</ul>
          </div>
        </section>
      ) : d.highlights.length > 0 && (
        <section className="section wrap split wide-right"><h2 data-reveal>{t("What brings people here")}</h2><ul className="rows big">{d.highlights.map((h) => <li key={h} data-reveal><h3>{t(h)}</h3></li>)}</ul></section>
      )}
      {(d.experiences.some((e) => e.text) || d.seasonNote || d.note) && (
        <section className="section wrap split">
          <div><h2 data-reveal>{t("Worth making time for")}</h2>{!d.experiences.length && d.highlights.length > 0 && <ul className="ticks" style={{ marginTop: "1.2rem" }}>{d.highlights.map((h) => <li key={h}>{t(h)}</li>)}</ul>}
            <ul className="stack">{d.experiences.map((e) => <li key={e.name} data-reveal><h3>{t(e.name)}</h3>{e.text && <p className="soft">{t(e.text)}</p>}</li>)}</ul></div>
          <div className="sticky note">
            {d.seasonNote && <><h3>{t("When to come")}</h3><p>{t(d.seasonNote)}</p></>}
            {d.note && <><h3>{t("Before you go")}</h3><p>{t(d.note)}</p></>}
            <Link href="/travel-guide" className="link">{t("Read the travel guide")} <ArrowRight /></Link>
          </div>
        </section>
      )}
      {!d.wide && <div className="wrap" style={{ paddingBottom: "2rem" }}><Pending what={t("Photographs of {place}. Add {file} to Image/destinations and it appears here", { place: t(d.name), file: `${d.slug}.jpg` })} /></div>}
      {through.length > 0 && (
        <section className="section deep" id="journeys"><div className="wrap"><h2 data-reveal style={{ marginBottom: "2.5rem" }}>{t("Journeys through {place}", { place: t(d.name) })}</h2>
          <div className="card-grid">{through.slice(0, 6).map((j) => <JourneyCard key={j.slug} j={summary(j, t)} />)}</div>
          {through.length > 6 && <p style={{ marginTop: "2.5rem" }}><Link href="/journeys" className="link">{t("All journeys")} <ArrowRight /></Link></p>}
        </div></section>
      )}
      {near.length > 0 && <section className="section wrap"><h2 data-reveal style={{ marginBottom: "2.5rem" }}>{t("Also in {region}", { region: t.lang === "en" ? d.region.toLowerCase().replace("bhutan", "Bhutan") : t(d.region) })}</h2><div className="place-grid">{near.map((n, i) => <DestinationCard key={n.slug} d={n} i={i} />)}</div></section>}
      <JsonLd data={{ "@type": "TouristDestination", name: t.list([d.name, "Bhutan"]), description: t(d.summary), url: SITE.url + localPath(t.lang, `/destinations/${d.slug}`), ...(d.wide && { image: SITE.url + d.wide.src }), containedInPlace: { "@type": "Country", name: t("Bhutan") }, includesAttraction: d.places.map((p) => ({ "@type": "TouristAttraction", name: t(p.name), description: t(p.text) })) }} />
    </>
  );
}
