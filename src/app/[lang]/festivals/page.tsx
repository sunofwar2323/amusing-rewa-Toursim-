import type { Metadata } from "next";
import { JourneyCard } from "@/components/journey/JourneyCard";
import { FestivalList } from "@/components/place/FestivalList";
import { Closing } from "@/components/site/Closing";
import { Photo } from "@/components/site/Photo";
import { PhotoHero } from "@/components/site/PhotoHero";
import { festivals, guide, journeys } from "@/lib/content";
import { media } from "@/lib/media";
import { summary } from "@/lib/summary";
import { pageMeta } from "@/i18n/meta";
import { getT, localMedia } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/festivals", title: "Festivals of Bhutan, 2027 dates", description: "Tentative 2027 dates for Paro, Thimphu and Punakha Tshechu, the Black-necked Crane Festival and more, with etiquette for visitors." });
}

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PhotoHero title="Festivals" lead="A tshechu is a religious gathering first. The masked dances carry teachings, histories and local tradition." image={media("hero-bumthang")} />
      <section className="section wrap"><div className="head"><h2 data-reveal>{t("Through the year")}</h2><p className="lead soft" data-reveal>{t("Dates for 2027 are tentative. Many follow the lunar calendar, so reconfirm before you book flights.")}</p></div><FestivalList items={festivals} /></section>
      <section className="section night"><div className="contours" /><div className="wrap split" style={{ position: "relative" }}>
        <div><h2 data-reveal>{t("How to be a good guest")}</h2><ul className="ticks" style={{ marginTop: "1.6rem" }}>{guide.festivalEtiquette.map((e) => <li key={e}>{t(e)}</li>)}</ul></div>
        <div className="photo" data-reveal="clip" style={{ aspectRatio: "4 / 3" }}><Photo media={localMedia(t, media("gallery-masked-dancers"))} sizes="(max-width: 860px) 100vw, 45vw" /></div>
      </div></section>
      <section className="section wrap"><h2 data-reveal style={{ marginBottom: "2.5rem" }}>{t("Journeys timed to a festival")}</h2><div className="card-grid">{journeys.filter((j) => j.styles.includes("Festivals")).map((j) => <JourneyCard key={j.slug} j={summary(j, t)} />)}</div></section>
      <Closing title="Rooms go early in festival weeks." text="Tell us which festival you have in mind and we will check the calendar with you." image="gallery-festival-performers" />
    </>
  );
}
