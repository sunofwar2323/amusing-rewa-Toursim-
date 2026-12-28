import type { Metadata } from "next";
import { Closing } from "@/components/site/Closing";
import { ContactFacts } from "@/components/site/ContactFacts";
import Link from "@/components/site/Link";
import { PhotoHero } from "@/components/site/PhotoHero";
import { Slot } from "@/components/site/Slot";
import { slot } from "@/lib/slots";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/about/team", title: "Our Team", description: "Meet the founder, Chief Executive Officer and contact representatives of Amusing Rewa Travels, and find our official contact details." });
}

const nth = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Supplied by the company. Each contact can have their own email address; for now they share the official one. */
const CONTACTS = [
  { shot: "contactShanghai", name: "大禹治水", lang: "zh-Hans", role: "Contact representative in Shanghai", address: "Pudong New Area, Shanghai", email: "amusingrewatravels@gmail.com" },
  { shot: "contactLondon", name: "Ms Rachel", lang: "en", role: "Contact representative in London", address: "Guildford, Britain", email: "amusingrewatravels@gmail.com" },
] as const;

export default async function Page() {
  const t = await getT();
  const [founder, ceo, accounts, ...contacts] = await Promise.all([slot("founderPortrait"), slot("ceoPortrait"), slot("teamAccounts"), ...CONTACTS.map((c) => slot(c.shot))]);
  const sizes = "(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw";
  return (
    <>
      <PhotoHero title="Our Team" lead="The people who plan your journey in Bhutan, and the contacts you can reach in Shanghai and London." short />

      <section className="section wrap">
        <h2 data-reveal>{t("The people behind your journey")}</h2>
        <ul className="people">
          <li data-reveal style={nth(0)}><article className="pic-card"><Slot shot={founder} sizes={sizes} /><h3><Link href="/about/founder">Trasel Tashi Dema</Link></h3><p className="person-role">{t("Founder, Amusing Rewa Travels")}</p><p>{t("Our founder studied Mandarin Chinese in Xiamen, China, and began a career in tourism by welcoming Chinese-speaking travellers to Bhutan.")}</p></article></li>
          <li data-reveal style={nth(1)}><article className="pic-card"><Slot shot={ceo} sizes={sizes} /><h3><Link href="/about/founder#leadership">Karma Chophel</Link></h3><p className="person-role">{t("Chief Executive Officer, Amusing Rewa Travels")}</p><p>{t("Our Chief Executive Officer has worked as a Tourism Transport Manager, organising transportation services for travellers.")}</p></article></li>
          <li data-reveal style={nth(2)}><article className="pic-card"><Slot shot={accounts} sizes={sizes} /><h3>{t("Accounts in charge")}</h3></article></li>
        </ul>
      </section>

      <section className="section night" id="contacts"><div className="contours" /><div className="wrap" style={{ position: "relative" }}>
        <div className="head"><h2 data-reveal>{t("Our contacts abroad")}</h2><p className="lead soft" data-reveal>{t("Travellers can communicate directly with our international representatives through email for assistance with travel enquiries, personalised itineraries, and Bhutan tour arrangements.")}</p></div>
        <ul className="contacts">{CONTACTS.map((c, i) => (
          <li key={c.shot} data-reveal style={nth(i)}>
            <Slot shot={contacts[i]} sizes="(max-width: 560px) 100vw, (max-width: 1100px) 45vw, 22vw" />
            <div><h3 lang={c.lang}>{c.name}</h3><p className="person-role">{t(c.role)}</p>
              <dl><dt>{t("Address")}</dt><dd>{t(c.address)}</dd><dt>{t("Email")}</dt><dd><a href={`mailto:${c.email}`}>{c.email}</a></dd></dl></div>
          </li>
        ))}</ul>
      </div></section>

      <section className="section wrap split wide-right" id="contact"><h2 data-reveal>{t("Official contact details")}</h2><ContactFacts /></section>
      <Closing title={"Explore the Unseen.\nTravel with Heart."} image="hero-punakha" />
    </>
  );
}
