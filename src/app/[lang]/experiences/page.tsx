import type { Metadata } from "next";
import { Closing } from "@/components/site/Closing";
import { Photo } from "@/components/site/Photo";
import { PhotoHero } from "@/components/site/PhotoHero";
import { experienceGroups, experiences } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT, localMedia } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ path: "/experiences", title: "Experiences in Bhutan", description: t("{n} ways to take part: the Tiger’s Nest hike, archery, weaving, cooking, birdwatching and more, with time and effort for each.", { n: experiences.length }) });
}

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PhotoHero short title="Experiences" lead="Things to do with your hands, your feet and your attention. Add any of them to a journey." image={media("gallery-festival-performers")} position="50% 30%" />
      {experienceGroups().map((g, i) => (
        <section key={g.title} className={`section${i % 2 ? " deep" : ""}`}>
          <div className={`wrap split exp${i % 2 ? " flip" : ""}`}>
            <div className="sticky"><div className="photo exp-photo" data-reveal="clip"><Photo media={localMedia(t, media(g.image))} sizes="(max-width: 860px) 100vw, 44vw" /></div></div>
            <div>
              <h2 data-reveal>{t(g.title)}</h2><p className="lead soft" style={{ marginTop: "1rem" }} data-reveal>{t(g.line)}</p>
              <ul className="exp-list">{g.items.map((e) => <li key={e.slug} id={e.slug} data-reveal><h3>{t(e.name)}</h3><p>{t(e.description.replace(/[.;]?$/, "."))}</p><p className="meta"><span>{t(e.duration)}</span><span>{t(e.difficulty)}</span></p></li>)}</ul>
            </div>
          </div>
        </section>
      ))}
      <Closing title="Build a day around one of these." text="Availability, access, weather and safety are checked with each host before anything is confirmed." image="hero-paro" />
    </>
  );
}
