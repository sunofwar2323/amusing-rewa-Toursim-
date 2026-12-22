import type { Metadata } from "next";
import { JourneyBrowser } from "@/components/journey/JourneyBrowser";
import { Closing } from "@/components/site/Closing";
import { PhotoHero } from "@/components/site/PhotoHero";
import { STYLES } from "@/content/curation";
import { journeys } from "@/lib/content";
import { media } from "@/lib/media";
import { summary } from "@/lib/summary";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ path: "/journeys", title: "Journeys in Bhutan", description: t("{n} planned Bhutan itineraries, from three days in Paro and Thimphu to weeks in the high Himalaya. Compare by length and interest.", { n: journeys.length }) });
}

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PhotoHero short title="Journeys" lead="Each itinerary is a starting point. Lengthen it, slow it down, or join two together." image={media("destinations-duchula-pass")} />
      <section className="section wrap" style={{ paddingTop: "clamp(2rem, 4vw, 3.5rem)" }}><JourneyBrowser journeys={journeys.map((j) => summary(j, t))} styles={STYLES.map((id) => ({ id, label: t(id) }))} /></section>
      <Closing title="None of these quite right?" text="Tell us what is missing. Private routes can be shaped around your dates, your interests and the people coming with you." />
    </>
  );
}
