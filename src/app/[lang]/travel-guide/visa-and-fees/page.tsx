import type { Metadata } from "next";
import { Faq } from "@/components/site/Faq";
import { PhotoHero } from "@/components/site/PhotoHero";
import { visa } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/travel-guide/visa-and-fees", title: "Bhutan visa, permits and fees", description: "Entry documents by nationality, the Sustainable Development Fee, published government charges and how to apply for a Bhutan visa." });
}

const clean = (s: string) => s.replace(/\s*\((?:Visit Bhutan FAQs|per the Visit Bhutan FAQs)\)/g, "").replace(/, per the Visit Bhutan FAQs/, "").replace(/; verify at application/, "");

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PhotoHero short title="Visa and fees" lead="A practical summary, not immigration advice. The official portal always has the final word." image={media("gallery-thimphu-valley")} crumbs={[{ href: "/", label: "Home" }, { href: "/travel-guide", label: "Travel guide" }]} />
      <div className="wrap"><p className="checked"><strong>{t("Last checked {date}.", { date: t(visa.checked) })}</strong> {t("Rules and concessions change. Confirm yours on the official immigration site before booking flights:")} <a href="https://www.immi.gov.bt/">immi.gov.bt</a>. {t("A permit or visa does not guarantee entry; the officer at the border decides.")}{t.lang !== "en" && <> {t("This page is a translation. If it differs from the official sources, the official sources apply.")}</>}</p></div>
      <section className="section wrap" style={{ paddingTop: "3.5rem" }}><h2 data-reveal style={{ marginBottom: "2rem" }}>{t("What you need to enter")}</h2>
        <ul className="rows">{visa.glance.map((g) => <li key={g.who}><div><h3>{t(g.who)}</h3><p style={{ marginTop: "0.3rem" }}>{t(g.document)}</p></div><div><p>{t.s(g.route)}</p><p style={{ marginTop: "0.5rem" }}><strong style={{ color: "var(--ink)" }}>SDF:</strong> {t(clean(g.sdf))}</p></div></li>)}</ul></section>
      <section className="section deep"><div className="wrap"><div className="head"><h2 data-reveal>{t("Published charges")}</h2><p className="lead soft" data-reveal>{t("The Sustainable Development Fee (SDF) is a government levy. It is separate from the visa fee and from the price of a journey.")}</p></div>
        <div className="table-scroll" tabIndex={0} role="region" aria-label={t("Published charges")}><table><thead><tr><th scope="col">{t("Charge")}</th><th scope="col">{t("Amount")}</th><th scope="col">{t("When it is paid")}</th></tr></thead><tbody>{visa.fees.filter((f) => !/verified/.test(f.amount)).map((f) => <tr key={f.charge}><th scope="row">{t(f.charge)}</th><td>{t(clean(f.amount))}</td><td>{t(f.when)}</td></tr>)}</tbody></table></div></div></section>
      <section className="section wrap split wide-right"><h2 className="sticky" data-reveal>{t("Applying, step by step")}</h2><ol className="steps">{visa.steps.map((s) => <li key={s.title}><h3>{t(s.title)}</h3><p className="soft">{t(s.text)}</p></li>)}</ol></section>
      <section className="section night"><div className="contours" /><div className="wrap split" style={{ position: "relative" }}><div><h2 data-reveal>{t("Before leaving home")}</h2><ul className="ticks" style={{ marginTop: "1.4rem" }}>{visa.before.map((b) => <li key={b}>{t(b)}</li>)}</ul></div>
        <div><h2 data-reveal>{t("Official sources")}</h2><ul className="stack">{visa.links.slice(0, 8).map((l) => <li key={l.url}><h3><a href={l.url} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>{t(l.name)}</a></h3><p className="soft">{t(l.text)}</p></li>)}</ul></div></div></section>
      <section className="section wrap split wide-right"><h2 data-reveal>{t("Common questions")}</h2><Faq items={visa.faqs} schema /></section>
    </>
  );
}
