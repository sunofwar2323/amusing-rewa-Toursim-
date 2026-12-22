import type { festivals } from "@/lib/content";
import { getT } from "@/i18n/server";

export async function FestivalList({ items }: { items: typeof festivals }) {
  const t = await getT();
  return (
    <ul className="fest">
      {items.map((f) => <li key={f.name} data-reveal><p className="fest-when">{t(f.when)}</p><h3>{t(f.name)}</h3><p className="fest-what"><span>{t(f.place)}</span>{t.s(f.text)}</p></li>)}
    </ul>
  );
}
