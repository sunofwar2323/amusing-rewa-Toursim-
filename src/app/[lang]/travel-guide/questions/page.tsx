import type { Metadata } from "next";
import { Closing } from "@/components/site/Closing";
import { Faq } from "@/components/site/Faq";
import { PhotoHero } from "@/components/site/PhotoHero";
import { guide } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ path: "/travel-guide/questions", title: "Bhutan travel questions, answered", description: t("{n} short answers about visiting Bhutan: visas, fees, guides, weather, altitude, food, money and festivals.", { n: guide.faqs.length }) });
}

const GROUPS: [string, RegExp][] = [
  ["Planning and entry", /visa|SDF|Development Fee|tourists\?|days are|independently|guide\?$|airport|airlines|by road|insurance|self-drive|domestic flights|Gelephu/i],
  ["Seasons, sights and trails", /best time|cold|snow|Himalayas|cranes|festival|Tshechu|Tiger|trek|children|photography/i],
  ["Food, money and daily life", /./],
];

export default async function Page() {
  const t = await getT();
  const left = [...guide.faqs];
  const groups = GROUPS.map(([title, re]) => { const items = left.filter((f) => re.test(f.q)); items.forEach((f) => left.splice(left.indexOf(f), 1)); return { title, items }; });
  return (
    <>
      <PhotoHero short title="Questions" lead="Short answers to what visitors ask most." image={media("destinations-thimphu")} crumbs={[{ href: "/", label: "Home" }, { href: "/travel-guide", label: "Travel guide" }]} />
      {groups.map((g, i) => <section key={g.title} className={`section${i % 2 ? " deep" : ""}`}><div className="wrap split wide-right"><h2 className="sticky" data-reveal>{t(g.title)}</h2><Faq items={g.items} schema={i === 0} /></div></section>)}
      <Closing title="Still wondering?" text="Send the question with your travel dates, if you have them." />
    </>
  );
}
