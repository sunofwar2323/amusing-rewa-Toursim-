import "server-only";
import rawJourneys from "@/content/generated/journeys.json";
import rawDestinations from "@/content/generated/destinations.json";
import rawExperiences from "@/content/generated/experiences.json";
import rawInclusions from "@/content/generated/inclusions.json";
import rawTreks from "@/content/generated/treks.json";
import rawWildlife from "@/content/generated/wildlife.json";
import rawGuide from "@/content/generated/guide.json";
import rawVisa from "@/content/generated/visa.json";
import rawMap from "@/content/generated/map.json";
import { DESTINATION_LINES, EXPERIENCE_GROUPS, JOURNEYS, type Style } from "@/content/curation";
import { media, placeMedia, type Media } from "./media";

export type Stop = { name: string; text: string; destination: string };
export type Day = { from: number; to: number; title: string; text: string; overnight: string | null; place: string | null; stops: Stop[] };
export type Journey = {
  number: number; slug: string; title: string; fullName: string; line: string; overview: string; category: string; days: number; daysLabel: string;
  route: string; places: string[]; highlights: string[]; difficulty: string; season: string; requirements: string; styles: Style[]; plan: Day[]; image: Media; tall: Media;
};
export type Named = { name: string; text: string };
export type Destination = {
  slug: string; name: string; region: string; summary: string; line: string; elevation: number | null; stay: string; gettingThere: string; note: string;
  highlights: string[]; history: string[]; today: string[]; places: Named[]; experiences: Named[]; seasonNote: string; detailed: boolean; wide: Media | null; tall: Media | null;
};

const sentence = (s: string) => { const t = s.trim(); return t ? t[0].toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? "" : ".") : ""; };

export const journeys: Journey[] = rawJourneys.map((j) => {
  // A journey added to Details/ before it is curated still gets a page.
  const c = JOURNEYS[j.number] ?? {
    slug: j.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: j.name, days: parseInt(j.durationText) || j.days.at(-1)?.to || 1,
    styles: ["Culture"] as Style[], image: "hero-punakha", tall: "hero-punakha-mobile", line: j.overview,
  };
  return {
    number: j.number, slug: c.slug, title: c.title, fullName: j.name, line: c.line, overview: j.overview, category: j.category, days: c.days,
    daysLabel: ("daysLabel" in c && c.daysLabel) || `${c.days} days`, route: j.route, places: j.places, highlights: j.highlights,
    difficulty: sentence(j.difficulty), season: sentence(j.season), requirements: sentence(j.requirements), styles: c.styles, plan: j.days as Day[], image: media(c.image), tall: media(c.tall),
  };
});

export const destinations: Destination[] = (rawDestinations as unknown as Destination[]).map((d) => ({
  ...d, elevation: d.elevation ?? null, stay: d.stay ?? "", gettingThere: d.gettingThere ?? "", note: d.note ?? "",
  line: DESTINATION_LINES[d.slug] ?? d.summary, wide: placeMedia(d.slug, "wide"), tall: placeMedia(d.slug, "tall"),
}));

export const experiences = rawExperiences;
export const inclusions = rawInclusions;
export const treks = rawTreks;
export const wildlife = rawWildlife;
export const guide = rawGuide;
export const visa = rawVisa;
export const map = rawMap as unknown as { width: number; height: number; outline: string; points: Record<string, [number, number]> };

export const REGIONS = ["Western Bhutan", "Central Bhutan", "Eastern Bhutan", "Southern Bhutan"] as const;
export const journeyBy = (slug: string) => journeys.find((j) => j.slug === slug);
export const destinationBy = (slug: string) => destinations.find((d) => d.slug === slug);
export const journeysThrough = (slug: string) => journeys.filter((j) => j.places.includes(slug));
export const relatedJourneys = (j: Journey) =>
  journeys.filter((x) => x.slug !== j.slug)
    .map((x) => ({ x, s: x.styles.filter((s) => j.styles.includes(s)).length * 3 - Math.abs(x.days - j.days) / 3 }))
    .sort((a, b) => b.s - a.s).slice(0, 3).map(({ x }) => x);

export const experienceGroups = () => {
  const listed = new Set(EXPERIENCE_GROUPS.flatMap((g) => g.slugs));
  const extra = experiences.filter((e) => !listed.has(e.slug));
  const groups = EXPERIENCE_GROUPS.map((g) => ({ ...g, items: g.slugs.map((s) => experiences.find((e) => e.slug === s)).filter((e) => e !== undefined) }));
  if (extra.length) groups[0] = { ...groups[0], items: [...groups[0].items, ...extra] };
  return groups;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const order = (when: string) => { const m = MONTHS.findIndex((x) => when.includes(x)); return m < 0 ? 10.5 : m + Number(/\d+/.exec(when)?.[0] ?? 0) / 3000; };

/** The dates in Details/ carry a source note in brackets; show it apart from the date. */
export const festivals = guide.festivals.map((f) => {
  const m = /^(.*?)\s*\((.*)\)$/.exec(f.when);
  const when = (m ? m[1] : f.when).replace("Usually spring; 2027 tentative listing ", "").replace(/; (check|annual).*$/, "");
  const fixed = /\d/.test(when);
  return { ...f, when: /^\d+–\d+ April$/.test(when) ? `${when} 2027` : when, tentative: true, fixed };
}).sort((a, b) => order(a.when) - order(b.when));
