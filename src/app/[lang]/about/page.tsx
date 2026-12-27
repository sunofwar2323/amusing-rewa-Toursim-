import type { Metadata } from "next";
import { Reach } from "@/components/about/Reach";
import { Closing } from "@/components/site/Closing";
import { CompanySections } from "@/components/site/CompanySections";
import Link from "@/components/site/Link";
import { Pending } from "@/components/site/Pending";
import { PhotoHero } from "@/components/site/PhotoHero";
import { Slot } from "@/components/site/Slot";
import { ArrowRight, Bed, Route, Speech, Vehicle } from "@/components/site/icons";
import { guide } from "@/lib/content";
import { COMPANY } from "@/lib/site";
import { slot } from "@/lib/slots";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/about", title: "About the Company", description: "Amusing Rewa Travels is a Bhutanese travel company creating authentic, personalised journeys in the Kingdom of Bhutan." });
}

/** Source: "about company.pdf" and "Founder.pdf". */
const STORY = [
  "Founded with a passion for tourism, cultural exchange, and genuine Bhutanese hospitality, we take pride in offering thoughtfully designed journeys that reflect the unique interests and expectations of every traveller.",
  "We are proud to have served international clients from Shanghai, Singapore, and London, building valuable relationships and gaining experience in welcoming travellers from diverse cultural backgrounds.",
  "Our team brings together professional expertise in Mandarin-speaking tourism, luxury hospitality, transportation management, and travel logistics to ensure that every journey is carefully planned and comfortably experienced.",
];
const EXPERTISE = [
  { icon: Speech, title: "Mandarin-speaking tourism", text: "Our founder studied Mandarin Chinese in Xiamen, China, and began a career in tourism by welcoming Chinese-speaking travellers to Bhutan." },
  { icon: Bed, title: "Luxury hospitality", text: "Experience with renowned hospitality brands, including Six Senses, Aman and COMO Uma, shapes our attention to detail." },
  { icon: Vehicle, title: "Transportation management", text: "Our Chief Executive Officer has worked as a Tourism Transport Manager, organising transportation services for travellers." },
  { icon: Route, title: "Travel logistics", text: "Every arrangement is coordinated and carefully managed, for a comfortable and seamless journey." },
];
const KINDS = [
  { shot: "journeyCultural", href: "/journeys/cultural-bhutan", title: "Cultural journeys", text: "Dzongs, crafts, festivals and village life." },
  { shot: "journeyLuxury", href: "/plan", title: "Luxury holidays", text: "Thoughtful service, with attention to every detail." },
  { shot: "journeySpiritual", href: "/journeys/wellness-retreat", title: "Spiritual retreats", text: "Monasteries, reflection and quiet time." },
  { shot: "journeyAdventure", href: "/trekking", title: "Himalayan adventures", text: "High trails and mountain passes." },
] as const;

/** General planning steps from Details/; replaced by client-journey.md when it arrives. */
const STEPS = [
  { title: "You tell us the outline", text: "Dates, nationality, who is coming, ages, interests, the kind of hotel you like and anything we should know about mobility or fitness." },
  { title: "The route is checked", text: "Road times, guide and vehicle availability, accommodation, permits and seasonal access." },
  { title: "You receive an itemised quotation", text: "Currency, government fees, visa, hotels, meals, transport, activities and exclusions, each on its own line." },
  { title: "The itinerary is agreed in writing", text: "Payment terms and cancellation conditions are set out in the booking agreement." },
  { title: "Visa and permits are arranged", text: "Through official channels, before you travel." },
  { title: "Final details arrive", text: "Travel documents, emergency contacts, guide details and pickup instructions." },
];
const nth = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function Page() {
  const t = await getT();
  const { profile, story, journey, business, policies } = COMPANY;
  const [hero, team, shanghai, ...kinds] = await Promise.all([slot("companyHero"), slot("companyStory"), slot("contactShanghai"), ...KINDS.map((k) => slot(k.shot))]);
  return (
    <>
      <PhotoHero title="Explore the Unseen, Experience the Extraordinary" lead="Amusing Rewa Travels (ART) is a Bhutanese travel company dedicated to creating authentic, personalised, and unforgettable travel experiences in the beautiful Kingdom of Bhutan." shot={hero}>
        <div className="btn-row"><Link href="/plan" className="btn light">{t("Plan your trip")} <ArrowRight /></Link><Link href="/about/founder" className="link">{t("Meet our founder")}</Link></div>
      </PhotoHero>

      <section className="section wrap about-story">
        <div><h2 data-reveal>{t("Our story")}</h2><div className="prose" data-reveal>{STORY.map((p) => <p key={p}>{t(p)}</p>)}</div>{story && <CompanySections doc={story} />}{profile && <CompanySections doc={profile} />}</div>
        <div data-reveal="clip"><Slot shot={team} sizes="(max-width: 860px) 100vw, 40vw" /></div>
      </section>

      <section className="section deep"><div className="wrap">
        <h2 data-reveal>{t("What we do well")}</h2>
        <ul className="skills">{EXPERTISE.map(({ icon: Icon, title, text }, i) => <li key={title} data-reveal style={nth(i)}><div><Icon /><h3>{t(title)}</h3><p>{t(text)}</p></div></li>)}</ul>
      </div></section>

      <section className="section wrap">
        <div className="head"><h2 data-reveal>{t("Four ways to travel")}</h2><p className="lead soft" data-reveal>{t("Whichever you are planning, our team is dedicated to helping you discover the extraordinary beauty of Bhutan.")}</p></div>
        <ul className="kinds">{KINDS.map((k, i) => <li key={k.title} data-reveal style={nth(i)}><article className="pic-card"><Slot shot={kinds[i]} alt="" sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" /><h3><Link href={k.href}>{t(k.title)}</Link></h3><p>{t(k.text)}</p></article></li>)}</ul>
      </section>

      <section className="section night"><div className="contours" /><div className="wrap" style={{ position: "relative" }}>
        <div className="head"><h2 data-reveal>{t("Our international presence")}</h2><p className="lead soft" data-reveal>{t("To make travel planning easier and more convenient, we have offices and contact representatives in Shanghai, Singapore, London, and Thailand.")}</p></div>
        <Reach />
        <div className="reach-foot"><figure data-reveal><Slot shot={shanghai} alt="" sizes="(max-width: 860px) 70vw, 280px" /><figcaption>{t("Our contact representative in Shanghai")}</figcaption></figure><div><p className="lead">{t("Travellers can communicate directly with our international representatives through email for assistance with travel enquiries, personalised itineraries, and Bhutan tour arrangements.")}</p><Pending what="The email address of each international representative" file="business-details.md" /></div></div>
      </div></section>

      <section className="section wrap"><p className="statement" data-reveal>{t("At Amusing Rewa Travels, we believe that great journeys begin with genuine connections, thoughtful planning, and exceptional hospitality.")}</p></section>

      <section className="section deep"><div className="wrap split wide-right"><h2 className="sticky" data-reveal>{t("How a journey is planned")}</h2>
        {journey ? <CompanySections doc={journey} numbered /> : <ol className="steps">{STEPS.map((s) => <li key={s.title} data-reveal><h3>{t(s.title)}</h3><p className="soft">{t(s.text)}</p></li>)}</ol>}</div></section>
      <section className="section night"><div className="contours" /><div className="wrap split wide-right" style={{ position: "relative" }}><h2 data-reveal>{t("What we ask of every visitor")}</h2><ul className="rows">{guide.responsible.slice(0, 4).map((r) => <li key={r.title}><h3>{t(r.title)}</h3><p>{t(r.text)}</p></li>)}</ul></div></section>
      <section className="section wrap split wide-right" id="contact"><h2 data-reveal>{t("Contact and terms")}</h2><div className="stack">{business ? <CompanySections doc={business} /> : <Pending what="Office address, email, phone and business details" file="business-details.md" />}{policies ? <CompanySections doc={policies} /> : <Pending what="Deposit, payment, cancellation and refund terms" file="policies.md" />}</div></section>
      <Closing title={"Explore the Unseen.\nTravel with Heart."} image="hero-punakha" />
    </>
  );
}
