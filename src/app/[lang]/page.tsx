import Link from "@/components/site/Link";
import { Climb } from "@/components/home/Climb";
import { Coverflow, type Place } from "@/components/home/Coverflow";
import { Fan } from "@/components/home/Fan";
import { Hero } from "@/components/home/Hero";
import { Partners } from "@/components/home/Partners";
import { Ring } from "@/components/home/Ring";
import { Statement } from "@/components/home/Statement";
import { Closing } from "@/components/site/Closing";
import { ArrowRight } from "@/components/site/icons";
import { Photo } from "@/components/site/Photo";
import { FestivalList } from "@/components/place/FestivalList";
import { Panorama } from "@/components/three/Panorama";
import { HOME_DESTINATIONS, HOME_RING } from "@/content/curation";
import { destinationBy, destinations, festivals, guide, journeys } from "@/lib/content";
import { galleryMedia, media } from "@/lib/media";
import { getT, localMedia } from "@/i18n/server";

const SEASON_PHOTOS = ["hero-punakha-mobile", "destinations-mobile-view-bumthang", "destinations-mobile-view-dochula-pass", "hero-phobjikha-mobile"];

export default async function Home() {
  const t = await getT();
  const places = HOME_DESTINATIONS.map(destinationBy).filter((d) => d?.tall).map((d) => ({ slug: d!.slug, name: t(d!.name), region: t(d!.region.replace(" Bhutan", "")), line: t(d!.line), elevation: d!.elevation, tall: localMedia(t, d!.tall!) })) satisfies Place[];
  const paro = destinationBy("paro")!, taktsang = paro.places.find((p) => p.name.startsWith("Taktsang"))!;
  const glance = (label: string) => guide.glance.find((g) => g.label === label)?.value ?? "";
  const shots = galleryMedia().filter((m) => m.width > m.height).slice(0, 14).map((m) => localMedia(t, m));

  return (
    <>
      <Hero wide={localMedia(t, media("destinations-punkha4"))} tall={localMedia(t, media("destinations-mobile-view-paro"))} facts={[
        { value: String(destinations.length), label: t("places to explore") }, { value: String(journeys.length), label: t("planned journeys") }, { value: `${Math.min(...journeys.map((j) => j.days))}–${Math.max(...journeys.map((j) => j.days))}`, label: t("days, or longer") },
      ]} />

      <section className="section wrap">
        <Statement text={t("Bhutan is not a checklist of monuments. It asks for time: to understand the landscape, the rhythm of village life, and what its sacred places mean to the people who use them.")} />
        <div className="statement-foot">
          <p className="lead soft">{t("Known in {language} as Druk Yul, it rises from subtropical foothills in the south to the high Himalaya in the north. A short distance on the map can take several hours by road.", { language: t(glance("National language")) })}</p>
          <Link href="/bhutan" className="link">{t("About the kingdom")} <ArrowRight /></Link>
        </div>
      </section>

      <section className="section night flow-section">
        <div className="wrap head">
          <h2 data-reveal>{t("Six valleys to begin with")}</h2>
          <p className="lead soft" data-reveal>{t("Each has its own altitude, temperature and pace. Turn the cards, then step inside one.")}</p>
        </div>
        <Coverflow places={places} />
      </section>

      <section className="section fan-section">
        <div className="wrap">
          <div className="fan-head"><h2 data-reveal>{t("Pick a journey by its reason")}</h2></div>
          <Fan groups={["First visit", "Festivals", "Trekking", "Nature", "Slow and private"].map((id) => ({ id, label: t(id) }))} cards={journeys.map((j) => ({ slug: j.slug, title: t(j.title), line: t(j.line), daysLabel: t(j.daysLabel), styles: j.styles, image: localMedia(t, j.tall) }))} />
          <p className="fan-more"><Link href="/journeys" className="link">{t("All {n} journeys", { n: journeys.length })} <ArrowRight /></Link></p>
        </div>
      </section>

      <Climb from={paro.elevation!} to={3120} steps={[
        { title: "Start in the valley", text: "The trail begins low in Paro. Leave early: a measured pace takes most of the day.", image: media("gallery-countryside-mountains") },
        { title: "Into blue pine", text: "A steep path climbs steadily through forest. Water, good shoes and unhurried breathing matter here.", image: media("destinations-paro"), position: "80% 50%" },
        { title: "The viewpoint", text: "The trees open and the monastery stands opposite, across the gorge.", image: media("gallery-paro-taktsang-valley"), position: "30% 50%" },
        { title: "Taktsang", text: taktsang.text.replace(/\s*Reached on foot.*$/, ""), image: media("destinations-mobile-view-paro") },
      ].map((s) => ({ ...s, title: t(s.title), text: t(s.text) }))} />

      <section className="section wrap">
        <Ring items={HOME_RING.map((r) => ({ ...r, title: t(r.title), image: media(r.image) }))}>
          <h2>{t("Join in, gently")}</h2>
          <p className="soft">{t("Cook, walk, weave, watch. Small encounters, arranged ahead with the people who host them.")}</p>
          <Link href="/experiences" className="btn">{t("See experiences")} <ArrowRight /></Link>
        </Ring>
      </section>

      <section className="section deep">
        <div className="wrap">
          <div className="head"><h2 data-reveal>{t("There is no single best month")}</h2><p className="lead soft" data-reveal>{t("Match the season to the route, the altitude and how you feel about cold or rain.")}</p></div>
          <div className="seasons">
            {guide.seasons.map((s, i) => {
              const [name, months] = s.name.split(/\s*\(|\)/);
              return <article key={s.name} className="season" data-reveal="clip" style={{ "--i": i } as React.CSSProperties}><Photo media={media(SEASON_PHOTOS[i])} alt="" sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" /><div><h3>{t(name.replace(" / monsoon", ""))}</h3><p className="m">{t(months)}</p><p>{t("{conditions} Good for {good}.", { conditions: t.s(s.conditions), good: t.lc(s.good) })}</p></div></article>;
            })}
          </div>
        </div>
      </section>

      <section className="section night">
        <div className="contours" />
        <div className="wrap" style={{ position: "relative" }}>
          <div className="head"><h2 data-reveal>{t("Plan around a festival")}</h2><p className="lead soft" data-reveal>{t("Masked dances, held for the local community and open to respectful guests. Dates follow the lunar calendar and are confirmed each year.")}</p></div>
          <FestivalList items={festivals.filter((f) => f.fixed).slice(0, 5)} />
          <p style={{ marginTop: "2rem" }}><Link href="/festivals" className="link">{t("The festival calendar")} <ArrowRight /></Link></p>
        </div>
      </section>

      <section className="section" style={{ overflow: "clip" }}>
        <div className="wrap head" style={{ marginBottom: "1rem" }}><h2 data-reveal>{t("Stand in the middle of it")}</h2><p className="lead soft" data-reveal><Link href="/gallery" className="link">{t("All photographs")} <ArrowRight /></Link></p></div>
        <Panorama shots={shots} />
      </section>

      <Partners />
      <Closing />
    </>
  );
}
