import type { Metadata } from "next";
import Link from "@/components/site/Link";
import { Statement } from "@/components/home/Statement";
import { Closing } from "@/components/site/Closing";
import { ArrowRight } from "@/components/site/icons";
import { Photo } from "@/components/site/Photo";
import { PhotoHero } from "@/components/site/PhotoHero";
import { guide } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT, localMedia } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/bhutan", title: "About Bhutan: history, culture and food", description: "The kingdom of Bhutan in brief: a timeline, Gross National Happiness, Buddhism, dzongs, dress, archery, food and the environment." });
}

const SKIP = /Population/;

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PhotoHero title="The kingdom" lead={guide.welcome[0].split(". ")[0] + ". " + guide.welcome[0].split(". ")[1].replace(/\.?$/, ".")} image={media("extra-image-cover")} position="50% 40%" />
      <div className="wrap"><dl className="facts">{guide.glance.filter((g) => /Capital|language|Currency|structure|Land area|Time zone/.test(g.label) && !SKIP.test(g.label)).map((g) => <div key={g.label}><dt>{t(g.label.replace("Administrative structure", "Districts"))}</dt><dd>{t(g.value.replace(/ \((official.*|districts)\)/, ""))}</dd></div>)}</dl></div>
      <section className="section wrap"><Statement text={t(guide.gnh.intro[0].split(". ").slice(1).join(". ").replace(/^It /, "Gross National Happiness "))} /><ol className="pillars">{guide.gnh.pillars.map((p, i) => <li key={p.name} data-reveal style={{ "--i": i } as React.CSSProperties}><h3>{t(p.name)}</h3><p className="soft">{t(p.text)}</p></li>)}</ol><p className="soft" style={{ marginTop: "2rem", maxWidth: "46em" }}>{t("It is a national policy and measurement framework. It does not claim that everyone is always happy.")}</p></section>
      <section className="section night"><div className="contours" /><div className="wrap split wide-right" style={{ position: "relative" }}>
        <h2 className="sticky" data-reveal>{t("From first settlement to a young democracy")}</h2>
        <ol className="time">{guide.timeline.map((e) => <li key={e.when} data-reveal><p className="when">{t(e.when.replace(/ \((.*)\)/, ""))}</p><div><h3>{t(e.what)}</h3><p>{t(e.why)}</p></div></li>)}</ol>
      </div></section>
      <section className="section wrap">
        <h2 data-reveal style={{ marginBottom: "3rem" }}>{t("A living culture")}</h2>
        <div className="culture">
          {guide.culture.map((c, i) => <article key={c.title} data-reveal><h3>{t(c.title.replace("Traditional dress: gho and kira", "Gho and kira"))}</h3><p className="soft">{t(c.text)}</p>{i === 0 && <div className="photo"><Photo media={localMedia(t, media("hero-bumthang-mobile"))} sizes="(max-width: 700px) 100vw, 33vw" /></div>}{i === 6 && <div className="photo"><Photo media={localMedia(t, media("gallery-festival-performers"))} sizes="(max-width: 700px) 100vw, 33vw" /></div>}{i === 4 && <div className="photo"><Photo media={localMedia(t, media("destinations-punkha4"))} sizes="(max-width: 700px) 100vw, 33vw" /></div>}</article>)}
        </div>
      </section>
      <section className="section deep"><div className="wrap split">
        <div className="sticky"><div className="photo" data-reveal="clip" style={{ aspectRatio: "16 / 11" }}><Photo media={localMedia(t, media("gallery-bhutanese-dishes"))} sizes="(max-width: 860px) 100vw, 45vw" /></div><p className="soft" style={{ marginTop: "1rem" }}>{t("Meals can be spicy. Say early if you need mild food, a vegetarian menu or care with allergies.")}</p></div>
        <div><h2 data-reveal>{t("Chilli, cheese and red rice")}</h2><ul className="stack">{guide.food.map((f) => <li key={f.name} data-reveal><h3>{t(f.name)}</h3><p className="soft">{t.s(f.text)}</p></li>)}</ul></div>
      </div></section>
      <section className="section wrap split wide-right"><h2 data-reveal>{t("Forest first")}</h2><div className="prose">{guide.environment.slice(0, 2).map((p) => <p key={p} data-reveal>{t(p.replace(/\s*Use the latest official data.*$/, "").replace(/This status depends on (.*?); it should not.*$/, "The balance depends on $1."))}</p>)}<p><Link href="/travel-guide#responsible" className="link" style={{ fontFamily: "var(--sans)", fontSize: "1rem" }}>{t("Travel with care")} <ArrowRight /></Link></p></div></section>
      <Closing />
    </>
  );
}
