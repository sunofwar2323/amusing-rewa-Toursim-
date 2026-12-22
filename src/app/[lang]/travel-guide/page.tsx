import type { Metadata } from "next";
import Link from "@/components/site/Link";
import { Closing } from "@/components/site/Closing";
import { ArrowRight } from "@/components/site/icons";
import { PhotoHero } from "@/components/site/PhotoHero";
import { guide, visa } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/travel-guide", title: "Bhutan travel guide", description: "Practical advice for Bhutan: seasons, entry, money, connectivity, altitude, packing, temple etiquette and responsible travel." });
}

const PARTS = [["seasons", "Seasons"], ["around", "Getting around"], ["money", "Money and phones"], ["health", "Health and altitude"], ["etiquette", "Temple etiquette"], ["packing", "Packing"], ["responsible", "Travel with care"]];
async function List({ items }: { items: string[] }) {
  const t = await getT();
  return <ul className="ticks">{items.map((i) => <li key={i}>{t(i)}</li>)}</ul>;
}

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PhotoHero short title="Travel guide" lead="What to know before you go, and what to check again before you book." image={media("hero-thimphu")} />
      <section className="wrap guide-links">
        <Link href="/travel-guide/visa-and-fees" data-reveal><h2>{t("Visa and fees")}</h2><p>{t("Who needs what, the Sustainable Development Fee, and how to apply.")}</p><ArrowRight /></Link>
        <Link href="/travel-guide/questions" data-reveal style={{ "--i": 1 } as React.CSSProperties}><h2>{t("Questions")}</h2><p>{t("{n} short answers, from altitude to vegetarian food.", { n: guide.faqs.length + visa.faqs.length })}</p><ArrowRight /></Link>
        <Link href="/festivals" data-reveal style={{ "--i": 2 } as React.CSSProperties}><h2>{t("Festivals")}</h2><p>{t("Tentative dates for 2027 and how to attend respectfully.")}</p><ArrowRight /></Link>
      </section>
      <div className="wrap guide-body section">
        <nav className="sticky guide-nav" aria-label={t("On this page")}><ul>{PARTS.map(([id, label]) => <li key={id}><a href={`#${id}`}>{t(label)}</a></li>)}</ul></nav>
        <div className="guide-main">
          <section id="seasons"><h2>{t("Seasons")}</h2><div className="table-scroll" tabIndex={0} role="region" aria-label={t("Seasons compared")}><table><thead><tr><th scope="col">{t("Season")}</th><th scope="col">{t("Conditions")}</th><th scope="col">{t("Good for")}</th><th scope="col">{t("Consider")}</th></tr></thead><tbody>{guide.seasons.map((s) => <tr key={s.name}><th scope="row">{t(s.name.replace(" / monsoon", ""))}</th><td>{t(s.conditions)}</td><td>{t(s.good)}</td><td>{t(s.consider)}</td></tr>)}</tbody></table></div></section>
          <section id="around"><h2>{t("Getting around")}</h2>{guide.around.map((a) => <div key={a.title}><h3>{t(a.title)}</h3>{a.items.length ? <List items={a.items} /> : <p>{t(a.text)}</p>}</div>)}</section>
          <section id="money"><h2>{t("Money and phones")}</h2><h3>{t("Money")}</h3><List items={guide.money} /><h3>{t("Mobile and internet")}</h3><List items={guide.connectivity} /></section>
          <section id="health"><h2>{t("Health and altitude")}</h2><List items={guide.health} /><p className="soft">{t("General travel information, not medical advice. Talk to a clinician about altitude if you have health concerns. Emergency numbers in Bhutan: {numbers}.", { numbers: t(visa.emergency) })}</p></section>
          <section id="etiquette"><h2>{t("Temple etiquette")}</h2><List items={guide.etiquette} /></section>
          <section id="packing"><h2>{t("Packing")}</h2>{guide.packing.map((p) => <div key={p.title}><h3>{t(p.title)}</h3><List items={p.items} /></div>)}</section>
          <section id="responsible"><h2>{t("Travel with care")}</h2>{guide.responsible.map((r) => <div key={r.title}><h3>{t(r.title)}</h3><p>{t(r.text)}</p></div>)}</section>
          <p className="soft">{t("Checked {date}. Rules, schedules and conditions change; confirm with official sources before booking.", { date: t(guide.checked) })}</p>
        </div>
      </div>
      <Closing />
    </>
  );
}
