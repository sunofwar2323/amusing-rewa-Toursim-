import type { JourneySummary } from "@/components/journey/JourneyCard";
import type { Translate } from "@/i18n/locales";
import { destinationBy, type Journey } from "./content";

export const summary = (j: Journey, t: Translate): JourneySummary => {
  const names = j.places.map((p) => destinationBy(p)?.name ?? p);
  const where = names.length > 5 ? t("{names} and {n} more", { names: t.list(names.slice(0, 4)), n: names.length - 4 }) : t.list(names) || t("Northern Bhutan");
  return { slug: j.slug, title: t(j.title), line: t(j.line), daysLabel: t(j.daysLabel), days: j.days, styles: j.styles, tall: j.tall, where };
};
