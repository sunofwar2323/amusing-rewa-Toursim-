import type { Metadata } from "next";
import { BhutanMap } from "@/components/place/BhutanMap";
import { DestinationCard } from "@/components/place/DestinationCard";
import { Closing } from "@/components/site/Closing";
import { PhotoHero } from "@/components/site/PhotoHero";
import { destinations, map, REGIONS } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ path: "/destinations", title: "Destinations in Bhutan", description: t("{n} places across western, central, eastern and southern Bhutan, with altitude, how long to stay and how to get there.", { n: destinations.length }) });
}

const REGION_LINES: Record<string, string> = {
  "Western Bhutan": "Iconic dzongs, the capital, Tiger’s Nest and the high passes.", "Central Bhutan": "Sacred heritage, royal history and forest country.",
  "Eastern Bhutan": "Textiles, remote valleys and highland culture, for travellers with time.", "Southern Bhutan": "Subtropical foothills, border towns and farmland.",
};

export default async function Page() {
  const t = await getT();
  const order = [...destinations].sort((a, b) => Number(Boolean(b.tall)) - Number(Boolean(a.tall)) || Number(b.detailed) - Number(a.detailed));
  return (
    <>
      <PhotoHero short title="Destinations" lead="Twenty places, from subtropical foothills to the high Himalaya. Start with the map." image={media("gallery-highland-valley")} />
      <section className="section wrap" style={{ paddingTop: "clamp(2.5rem, 5vw, 4.5rem)" }}>
        <h2 className="vh">{t("Map")}</h2>
        <BhutanMap map={map} places={destinations.map((d) => ({ slug: d.slug, name: t(d.name), region: t(d.region), line: t(d.line), photo: d.wide }))} />
      </section>
      {REGIONS.map((r, i) => (
        <section key={r} className={`section${i % 2 ? "" : " deep"}`} id={r.split(" ")[0].toLowerCase()}>
          <div className="wrap">
            <div className="head"><h2 data-reveal>{t(r)}</h2><p className="lead soft" data-reveal>{t(REGION_LINES[r])}</p></div>
            <div className="place-grid">{order.filter((d) => d.region === r).map((d, n) => <DestinationCard key={d.slug} d={d} i={n} />)}</div>
          </div>
        </section>
      ))}
      <Closing title="Two valleys or ten?" text="Distances are short on the map and long on the road. We can help you choose how much to fit in." image="destinations-phobjikha" />
    </>
  );
}
