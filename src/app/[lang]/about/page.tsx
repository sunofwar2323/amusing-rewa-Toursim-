import type { Metadata } from "next";
import { Closing } from "@/components/site/Closing";
import { CompanySections } from "@/components/site/CompanySections";
import { Pending } from "@/components/site/Pending";
import { PhotoHero } from "@/components/site/PhotoHero";
import { guide } from "@/lib/content";
import { media } from "@/lib/media";
import { COMPANY, SITE } from "@/lib/site";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ path: "/about", title: "About us", description: t("About {name}, and how a private journey in Bhutan is planned.", { name: SITE.name }) });
}

/** General planning steps from Details/; replaced by client-journey.md when it arrives. */
const STEPS = [
  { title: "You tell us the outline", text: "Dates, nationality, who is coming, ages, interests, the kind of hotel you like and anything we should know about mobility or fitness." },
  { title: "The route is checked", text: "Road times, guide and vehicle availability, accommodation, permits and seasonal access." },
  { title: "You receive an itemised quotation", text: "Currency, government fees, visa, hotels, meals, transport, activities and exclusions, each on its own line." },
  { title: "The itinerary is agreed in writing", text: "Payment terms and cancellation conditions are set out in the booking agreement." },
  { title: "Visa and permits are arranged", text: "Through official channels, before you travel." },
  { title: "Final details arrive", text: "Travel documents, emergency contacts, guide details and pickup instructions." },
];

export default async function Page() {
  const t = await getT();
  const { profile, story, journey, business, policies } = COMPANY;
  return (
    <>
      <PhotoHero title={SITE.name} lead={profile?.intro[0] ?? "Private journeys in Bhutan."} image={media("hero-thimphu-mobile")} position="50% 80%" />
      <section className="section wrap split wide-right"><h2 className="sticky" data-reveal>{t(story?.title ?? "Our story")}</h2>{story ? <CompanySections doc={story} /> : <Pending what="The brand story" file="brand-story.md" />}</section>
      <section className="section deep"><div className="wrap split wide-right"><h2 className="sticky" data-reveal>{t("Who we are")}</h2>{profile ? <CompanySections doc={profile} skipIntro /> : <Pending what="The company profile: ownership, team, licence and history" file="company-profile.md" />}</div></section>
      <section className="section wrap split wide-right"><h2 className="sticky" data-reveal>{t("How a journey is planned")}</h2>
        {journey ? <CompanySections doc={journey} numbered /> : <ol className="steps">{STEPS.map((s) => <li key={s.title} data-reveal><h3>{t(s.title)}</h3><p className="soft">{t(s.text)}</p></li>)}</ol>}</section>
      <section className="section night"><div className="contours" /><div className="wrap split wide-right" style={{ position: "relative" }}><h2 data-reveal>{t("What we ask of every visitor")}</h2><ul className="rows">{guide.responsible.slice(0, 4).map((r) => <li key={r.title}><h3>{t(r.title)}</h3><p>{t(r.text)}</p></li>)}</ul></div></section>
      <section className="section wrap split wide-right" id="contact"><h2 data-reveal>{t("Contact and terms")}</h2><div className="stack">{business ? <CompanySections doc={business} /> : <Pending what="Office address, email, phone and business details" file="business-details.md" />}{policies ? <CompanySections doc={policies} /> : <Pending what="Deposit, payment, cancellation and refund terms" file="policies.md" />}</div></section>
      <Closing image="hero-punakha" />
    </>
  );
}
