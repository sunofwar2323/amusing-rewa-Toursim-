import type { Metadata } from "next";
import Image from "next/image";
import { Photo } from "@/components/site/Photo";
import { creditedMedia } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/photo-credits", title: "Photo credits", description: "Photographers and licences for the freely licensed pictures of Bhutan used on this site." });
}

export default async function Page() {
  const t = await getT();
  return (
    <section className="section wrap credits">
      <h1>{t("Photo credits")}</h1>
      <p className="lead soft">{t("The photographers behind the freely licensed pictures on this site.")}</p>
      <ul>
        {creditedMedia().map((m) => (
          <li key={m.id}>
            <div className="frame"><Photo media={m} alt="" sizes="160px" /></div>
            <div>
              <h2>{t(m.alt)}</h2>
              <p>{t("Photo: {name}", { name: m.credit.by })}. <a href={m.credit.licenceUrl}>{m.credit.licence}</a></p>
              <p><a href={m.credit.source}>{t("See the original")}<span className="vh">: {m.credit.title}</span></a></p>
            </div>
          </li>
        ))}
        <li>
          <div className="frame"><Image src="/maps/bhutan.webp" alt="" width={2400} height={1344} sizes="160px" quality={60} /></div>
          <div>
            <h2>{t("Satellite picture of Bhutan, used on the maps")}</h2>
            <p><a href="https://s2maps.eu">Sentinel-2 cloudless</a> by <a href="https://eox.at">EOX IT Services GmbH</a>. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
            <p>{t("Contains modified Copernicus Sentinel data 2016")}</p>
          </div>
        </li>
      </ul>
      <p className="soft">{t("Each picture was resized and is cropped to fit the page. The photographers do not endorse this site.")}</p>
    </section>
  );
}
