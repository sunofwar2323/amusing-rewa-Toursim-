import type { Metadata } from "next";
import { Lightbox } from "@/components/site/Lightbox";
import { Closing } from "@/components/site/Closing";
import { Panorama } from "@/components/three/Panorama";
import { galleryMedia } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT, localMedia } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/gallery", title: "Photographs of Bhutan", description: "Monasteries, valleys, festivals and wildlife across Bhutan, in photographs." });
}

export default async function Page() {
  const t = await getT();
  const all = galleryMedia().map((m) => localMedia(t, m));
  return (
    <>
      <section className="gallery-top"><div className="wrap"><h1>{t("Photographs")}</h1><p className="lead soft">{t("Turn the ring, or scroll for the full set.")}</p></div><Panorama shots={all.filter((m) => m.width > m.height).slice(0, 14)} /></section>
      <section className="section wrap" style={{ paddingTop: "4rem" }}><h2 className="vh">{t("All photographs")}</h2><Lightbox photos={all} /></section>
      <Closing title="See it for yourself." />
    </>
  );
}
