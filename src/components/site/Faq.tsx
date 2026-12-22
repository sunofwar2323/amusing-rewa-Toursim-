import { JsonLd } from "./JsonLd";
import { getT } from "@/i18n/server";

export async function Faq({ items, schema }: { items: { q: string; a: string }[]; schema?: boolean }) {
  const t = await getT();
  return (
    <div className="faq">
      {items.map((f) => <details key={f.q} name="faq"><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>)}
      {schema && <JsonLd data={{ "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: t(f.q), acceptedAnswer: { "@type": "Answer", text: t(f.a) } })) }} />}
    </div>
  );
}
