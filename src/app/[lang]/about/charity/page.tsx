import type { Metadata } from "next";
import { Closing } from "@/components/site/Closing";
import Link from "@/components/site/Link";
import { Slot } from "@/components/site/Slot";
import { ArrowRight } from "@/components/site/icons";
import { DREAM, SUPPORTERS, THANKS, TOGETHER, TRAVELLERS } from "@/content/founder-words";
import { slot } from "@/lib/slots";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/about/charity", title: "Charity and Foundation", description: "How our founder supports young monks in Bhutan with food, clothing and bedding, and the foundation Amusing Rewa Travels hopes to help build." });
}

/** Facts come from "Founder.pdf"; captions say only what the photos show. Each row pairs a wide and a tall photo. */
const VISITS = [
  [{ shot: "charityGifts", text: "Young monks with their parcels and gift bags." }, { shot: "charityBedding", text: "New blankets and bedding." }],
  [{ shot: "charityColours", text: "A brightly coloured gift for each of them." }, { shot: "charityParcels", text: "Each parcel is wrapped in paper and marked by hand with “Tashi Delek”, a wish for good fortune." }],
] as const;

export default async function Page() {
  const t = await getT();
  const [hero, ...rows] = await Promise.all([slot("charityHero"), ...VISITS.map((row) => Promise.all(row.map(async (v) => ({ text: v.text, shot: await slot(v.shot) }))))]);
  return (
    <>
      <section className="photo-hero night founder-hero">
        <div className="contours" />
        <div className="wrap inner">
          <div className="founder-words">
            <h1>{t("Charity and Foundation")}</h1>
            <p className="founder-role">{t("Food, clothing and care for young monks")}</p>
            <blockquote><p>{t("“What began as a simple act of compassion has become a meaningful part of my life’s journey.”")}</p></blockquote>
          </div>
          <div className="founder-photo"><div data-parallax="6"><Slot shot={hero} sizes="(max-width: 860px) 92vw, 40vw" preload /></div></div>
        </div>
      </section>

      <section className="section wrap split wide-right">
        <h2 data-reveal>{t("How it began")}</h2>
        <div><p className="vision" data-reveal>{t("It began with a visit to a remote monastery in the mountains of Bhutan.")}</p><div className="prose" data-reveal><p>{t("There, our founder, Trasel Tashi Dema, saw the challenging conditions in which the young monks were living, and was moved to help.")}</p><p>{t("Since then, our founder has been personally involved in bringing them food and clothing, to make daily life a little better.")}</p></div></div>
      </section>

      <section className="section deep"><div className="wrap">
        <div className="head"><h2 data-reveal>{t("What the visits bring")}</h2><p className="lead soft" data-reveal>{t("Warm bedding, wrapped parcels and small gifts, in photographs from the visits.")}</p></div>
        <div className="visits">{rows.map((row) => <div key={row[0].text}>{row.map((v) => <figure key={v.text} data-reveal><Slot shot={v.shot} sizes={`(max-width: 700px) 92vw, ${v.shot.width > v.shot.height ? 60 : 34}vw`} /><figcaption>{t(v.text)}</figcaption></figure>)}</div>)}</div>
      </div></section>

      <section className="section night" id="foundation"><div className="contours" /><div className="wrap split wide-right dream">
        <h2 data-reveal>{t("A foundation for young monks")}</h2>
        <div data-reveal><div className="prose">{DREAM.map((p) => <p key={p}>{t(p)}</p>)}</div><p className="signed"><strong>Trasel Tashi Dema</strong><span>{t("Founder, Amusing Rewa Travels")}</span></p></div>
      </div></section>

      <section className="section deep" id="message"><div className="wrap"><div className="letter" data-reveal>
        <h2>{t("A message from our founder")}</h2>
        <div className="prose"><p>{t(THANKS)}</p></div>
        <p className="signed"><strong>Trasel Tashi Dema</strong><span>{t("Founder, Amusing Rewa Travels")}</span></p>
        <div className="thanks"><p>{t("With sincere appreciation and gratitude to:")}</p><ul>{SUPPORTERS.map((s) => <li key={s.name}><strong lang={s.lang}>{s.name}</strong><span>{t(s.place)}</span></li>)}</ul></div>
      </div></div></section>

      <section className="section wrap split wide-right">
        <h2 data-reveal>{t("Tourism with compassion")}</h2>
        <div data-reveal><div className="prose"><p>{t(TOGETHER)}</p><p>{t(TRAVELLERS)}</p></div><div className="btn-row" style={{ marginTop: "2rem" }}><Link href="/plan" className="btn">{t("Plan your trip")} <ArrowRight /></Link><Link href="/about/founder" className="link">{t("Meet our founder")}</Link></div></div>
      </section>
      <Closing title={"Explore the Unseen.\nTravel with Heart."} image="gallery-highland-valley" />
    </>
  );
}
