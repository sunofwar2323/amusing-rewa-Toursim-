/**
 * Editorial layer over the generated content: which photo leads, how journeys
 * are grouped, and one opening line each. Facts stay in Details/.
 */
export type Style = "First visit" | "Culture" | "Festivals" | "Trekking" | "Nature" | "Active" | "Slow and private";
export const STYLES: Style[] = ["First visit", "Culture", "Festivals", "Trekking", "Nature", "Active", "Slow and private"];

type Entry = { slug: string; title: string; days: number; daysLabel?: string; styles: Style[]; image: string; tall: string; line: string };

export const JOURNEYS: Record<number, Entry> = {
  1: { slug: "three-day-bhutan-escape", title: "Bhutan Escape", days: 3, styles: ["First visit"], image: "hero-thimphu", tall: "hero-thimphu-mobile", line: "Two valleys, two nights, and enough of Bhutan to want more." },
  2: { slug: "paro-thimphu-discovery", title: "Paro & Thimphu Discovery", days: 4, styles: ["First visit", "Culture"], image: "gallery-paro-taktsang-valley", tall: "destinations-mobile-view-paro", line: "The capital first, then the climb to Tiger’s Nest." },
  3: { slug: "western-bhutan-highlights", title: "Western Bhutan Highlights", days: 5, styles: ["First visit", "Culture"], image: "destinations-duchula-pass", tall: "destinations-mobile-view-dochula-pass", line: "Over Dochula and down to the warm Punakha valley, at a brisk pace." },
  4: { slug: "cultural-bhutan", title: "Cultural Bhutan", days: 6, styles: ["Culture", "First visit"], image: "destinations-punkha4", tall: "hero-punakha-mobile", line: "Dzongs, crafts and a farmhouse table across three valleys." },
  5: { slug: "essential-bhutan", title: "Essential Bhutan", days: 7, styles: ["First visit", "Culture"], image: "hero-paro", tall: "hero-paro-mobile", line: "The classic first circuit: three valleys, the great dzongs and Tiger’s Nest." },
  6: { slug: "bhutan-discovery", title: "Bhutan Discovery", days: 8, styles: ["Nature", "Culture"], image: "gallery-highland-valley", tall: "hero-phobjikha-mobile", line: "The western valleys, then two slow nights in crane country." },
  7: { slug: "western-central-bhutan", title: "Western & Central Bhutan", days: 9, styles: ["Culture"], image: "extra-image-cover", tall: "hero-bumthang-mobile", line: "East to the royal fortress of Trongsa and the temples of Bumthang." },
  8: { slug: "bhutan-highlights", title: "Bhutan Highlights", days: 10, styles: ["Culture", "Nature"], image: "destinations-phobjikha", tall: "destinations-mobile-view-bumthang", line: "Six valleys, from the capital to Bhutan’s spiritual heartland." },
  9: { slug: "village-and-craft-bhutan", title: "Village & Craft Bhutan", days: 11, styles: ["Culture", "Slow and private"], image: "gallery-countryside-mountains", tall: "gallery-bhutanese-dishes", line: "Weavers, cooks and village paths between the great dzongs." },
  10: { slug: "bhutan-cultural-exploration", title: "Bhutan Cultural Exploration", days: 12, styles: ["Culture", "Slow and private"], image: "hero-bumthang", tall: "destinations-bumthang", line: "Two nights almost everywhere, so each valley has time to settle." },
  11: { slug: "complete-bhutan", title: "Complete Bhutan", days: 14, styles: ["Culture", "Nature"], image: "hero-punakha", tall: "hero-punakha-mobile", line: "Two weeks through the west and the centre, with a day in Ura or Tang." },
  12: { slug: "eastern-bhutan-expedition", title: "Eastern Bhutan Expedition", days: 18, styles: ["Culture", "Nature"], image: "gallery-highland-valley", tall: "destinations-mobile-view-gasa", line: "The long road east, to weaving villages and the edge of the highlands." },
  13: { slug: "grand-bhutan-journey", title: "Grand Bhutan Journey", days: 21, styles: ["Culture", "Nature"], image: "gallery-thimphu-valley", tall: "hero-thimphu-mobile", line: "Three weeks, eleven stops, one end of the kingdom to the other." },
  14: { slug: "bumdra-trek", title: "Bumdra Trek & Western Culture", days: 7, styles: ["Trekking", "Culture"], image: "destinations-paro", tall: "extra-image-parot1", line: "A night in camp high above Paro, then down towards Taktsang on foot." },
  15: { slug: "druk-path-trek", title: "Druk Path Trek", days: 7, daysLabel: "5–6 trekking days", styles: ["Trekking"], image: "gallery-countryside-mountains", tall: "destinations-mobile-view-dochula-pass", line: "Paro to Thimphu the old way, over the ridge and past the lakes." },
  16: { slug: "jomolhari-trek", title: "Jomolhari Trek", days: 9, daysLabel: "7–9 trekking days", styles: ["Trekking"], image: "destinations-mobile-view-gasa", tall: "gallery-highland-valley", line: "Remote valleys and high camps, with views toward Mount Jomolhari." },
  17: { slug: "snowman-trek", title: "Snowman Trek", days: 25, daysLabel: "25 days or longer", styles: ["Trekking"], image: "destinations-mobile-view-gasa", tall: "destinations-mobile-view-gasa", line: "Weeks across the high north. For experienced trekkers only." },
  18: { slug: "paro-festival-journey", title: "Paro Festival Journey", days: 5, styles: ["Festivals", "Culture"], image: "hero-bumthang", tall: "gallery-masked-dancers", line: "Days in the dance ground at the Paro Tshechu." },
  19: { slug: "thimphu-tshechu", title: "Thimphu Tshechu & Capital Culture", days: 6, styles: ["Festivals", "Culture"], image: "gallery-festival-performers", tall: "gallery-festival-performers", line: "The capital in its finest dress, for the autumn festival." },
  20: { slug: "family-discovery", title: "Bhutan Family Discovery", days: 8, styles: ["First visit", "Slow and private"], image: "gallery-countryside-mountains", tall: "destinations-mobile-view-bumthang", line: "Shorter visits, gentle walks and things to make by hand." },
  21: { slug: "honeymoon-escape", title: "Bhutan Honeymoon Escape", days: 7, styles: ["Slow and private"], image: "hero-punakha", tall: "hero-punakha-mobile", line: "Quiet valleys for two, with time set aside for nothing at all." },
  22: { slug: "wellness-retreat", title: "Wellness & Mindfulness Retreat", days: 8, styles: ["Slow and private"], image: "destinations-thimphu", tall: "destinations-mobile-view-thimphu", line: "Rest, gentle walks, reflection and a hot-stone bath." },
  23: { slug: "birdwatching-and-wildlife", title: "Birdwatching & Wildlife", days: 10, styles: ["Nature"], image: "destinations-phobjikha", tall: "hero-phobjikha-mobile", line: "Dawn in the wetlands, from river lowlands to the crane valley." },
  24: { slug: "cycling-and-mountain-biking", title: "Cycling & Mountain Biking", days: 8, styles: ["Active"], image: "gallery-countryside-mountains", tall: "gallery-countryside-mountains", line: "Three valleys on two wheels, with a support vehicle behind." },
  25: { slug: "motorcycle-expedition", title: "Motorcycle Expedition", days: 10, styles: ["Active"], image: "destinations-duchula-pass", tall: "destinations-mobile-view-dochula-pass", line: "Mountain highways from Paro to Bumthang, and the ride back." },
};

export const HOME_DESTINATIONS = ["paro", "thimphu", "punakha", "phobjikha", "bumthang", "gasa"];

/** One line for each place on the home page. */
export const DESTINATION_LINES: Record<string, string> = {
  paro: "Where most journeys land, and where Tiger’s Nest holds to its cliff.",
  thimphu: "The capital: a dzong, a market and an archery ground.",
  punakha: "A warm valley where two rivers meet below a fortress.",
  phobjikha: "A wide glacial valley, and the cranes that winter in it.",
  bumthang: "Four high valleys and some of the kingdom’s oldest temples.",
  gasa: "Hot springs and remote villages under the high Himalaya.",
};

export const EXPERIENCE_GROUPS: { title: string; line: string; image: string; slugs: string[] }[] = [
  { title: "On foot and on the water", line: "Climb, camp, ride or run a river, with someone who knows the way.", image: "gallery-paro-taktsang-valley", slugs: ["tigers-nest-hike", "village-walk", "himalayan-camping", "mountain-biking", "white-water-rafting"] },
  { title: "At the table and in the home", line: "Red rice, chillies and cheese, and the people who cook them.", image: "gallery-bhutanese-dishes", slugs: ["farmhouse-visit", "bhutanese-cooking-class", "traditional-hot-stone-bath"] },
  { title: "In the hands of makers", line: "Weaving, painting, dress and the national sport.", image: "extra-image-cover", slugs: ["bhutanese-textile-encounter", "traditional-arts-demonstration", "gho-and-kira-experience", "archery-experience"] },
  { title: "In the sacred calendar", line: "Festivals and quiet sessions, attended as a respectful guest.", image: "gallery-festival-performers", slugs: ["festival-visit", "monastery-meditation", "spiritual-retreat"] },
  { title: "With patience and a lens", line: "First light, long views and winter visitors from the plateau.", image: "destinations-phobjikha", slugs: ["birdwatching", "photography-excursion"] },
];

export const HOME_RING: { slug: string; title: string; image: string }[] = [
  { slug: "tigers-nest-hike", title: "Tiger’s Nest hike", image: "extra-image-parot1" },
  { slug: "festival-visit", title: "Festival visit", image: "gallery-masked-dancers" },
  { slug: "bhutanese-cooking-class", title: "Cooking class", image: "gallery-bhutanese-dishes" },
  { slug: "birdwatching", title: "Birdwatching", image: "hero-phobjikha-mobile" },
  { slug: "traditional-arts-demonstration", title: "Traditional arts", image: "hero-bumthang-mobile" },
  { slug: "village-walk", title: "Village walk", image: "gallery-countryside-mountains" },
  { slug: "photography-excursion", title: "Photography", image: "gallery-highland-valley" },
  { slug: "monastery-meditation", title: "Meditation", image: "destinations-thimphu" },
];
