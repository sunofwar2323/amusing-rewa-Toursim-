import type { CompanyDoc } from "@/lib/site";
import { getT } from "@/i18n/server";

/** Renders any company Markdown file: introduction, labelled facts, then headed sections. */
export async function CompanySections({ doc, skipIntro, numbered }: { doc: CompanyDoc; skipIntro?: boolean; numbered?: boolean }) {
  const t = await getT();
  const facts = Object.entries(doc.fields), List = numbered ? "ol" : "ul";
  return (
    <div>
      {doc.intro.slice(skipIntro ? 1 : 0).length > 0 && <div className="prose">{doc.intro.slice(skipIntro ? 1 : 0).map((p) => <p key={p}>{t(p)}</p>)}</div>}
      {facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{t(k.charAt(0).toUpperCase() + k.slice(1))}</dt><dd>{t(v)}</dd></div>)}</dl>}
      <List className={numbered ? "steps" : "stack"}>
        {doc.sections.map((s) => <li key={s.title} data-reveal><h3>{t(s.title)}</h3>{s.paragraphs.map((p) => <p key={p} className="soft">{t(p)}</p>)}{s.items.length > 0 && <ul className="ticks">{s.items.map((i) => <li key={i}>{t(i)}</li>)}</ul>}</li>)}
      </List>
    </div>
  );
}
