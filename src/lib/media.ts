import manifest from "@/content/generated/media.json";
import credits from "../../content/images/credits.json";

/** Who took a free-licence photo, and on what terms. Our own photos have none. */
export type Credit = { title: string; by: string; licence: string; licenceUrl: string; source: string };
export type Media = { id: string; folder: string; name: string; src: string; width: number; height: number; blur: string; tone: string; alt: string; focus?: string; cardFocus?: string; credit?: Credit };
type Raw = Omit<Media, "alt" | "focus" | "cardFocus" | "credit"> & { stock?: true };
const all = manifest as unknown as Record<string, Raw>;

/** Written descriptions. A new photo without one is described by its file name. */
const ALT: Record<string, string> = {
  "destinations-bumthang": "A masked dancer in a carved animal mask and red costume, mid-gesture",
  "destinations-duchula-pass": "The Druk Wangyal chortens at Dochula pass in low golden light",
  "destinations-mobile-view-bumthang": "Farmers crossing a ripe grain field below a wooded hillside farmhouse",
  "destinations-mobile-view-dochula-pass": "Rows of white and red chortens at Dochula with forested ridges behind",
  "destinations-mobile-view-gasa": "Three framed portraits on posts in front of a snow-covered mountain face, with people seated on the grass",
  "destinations-mobile-view-paro": "Taktsang Monastery on its cliff at dusk, windows lit",
  "destinations-mobile-view-phobjikha": "Black-necked cranes in flight over pasture",
  "destinations-mobile-view-punakha": "Punakha Dzong framed by flowering jacaranda",
  "destinations-mobile-view-thimphu": "A large seated Buddha statue above a misty valley",
  "destinations-paro": "Taktsang Monastery built into a dark cliff above Paro",
  "destinations-phobjikha": "Cranes feeding on the valley floor at Phobjikha in morning mist",
  "destinations-punkha4": "Punakha Dzong stretched along the riverbank below a wooded hill",
  "destinations-thimphu": "Buddha Dordenma in profile, seen through pine branches",
  "destinations-haa": "Shelkardra temple on a wooded cliff in Haa",
  "destinations-trongsa": "Trongsa Dzong stretched along its ridge under broken cloud",
  "destinations-zhemgang": "A large white building with red roofs and carved windows above the trees in Zhemgang",
  "destinations-mongar": "Tsakaling Naktsang, a traditional manor with painted timber windows, in Mongar district",
  "destinations-lhuentse": "The white walls and red roofs of Lhuentse Dzong on its green hilltop",
  "destinations-trashigang": "Trashigang Dzong in sunlight against a dark hillside",
  "destinations-trashiyangtse": "People walking around the white stupa of Chorten Kora in Trashiyangtse",
  "destinations-samdrup-jongkhar": "Flower beds leading to the district administration building in Samdrup Jongkhar",
  "destinations-merak-and-sakteng": "Brokpa dancers leaping on a high meadow in wool costumes, two of them masked",
  "destinations-gelephu": "Trees and rooftops of Gelephu with the first hills beyond",
  "destinations-phuentsholing": "Phuentsholing spread below the hills, seen past a white prayer flag",
  "destinations-samtse": "Pemaling temple among bright green terraced fields in Samtse",
  "destinations-dagana": "Horses on the unpaved main road of Dagapela in Dagana",
  "destinations-tsirang": "A Buddhist prayer hall and tall prayer flag at Damphu, Tsirang",
  "gallery-bhutanese-dishes": "Wooden bowls of Bhutanese dishes, red rice and chillies on striped cloth",
  "gallery-countryside-mountains": "Walkers on a dirt road through farmland below forested hills",
  "gallery-dochula-chortens": "Chortens at Dochula seen from above through cypress branches",
  "gallery-festival-attendees": "A packed stadium crowd with a Bhutanese flag held up",
  "gallery-festival-gathering": "Bhutanese flags waved across a full stadium",
  "gallery-festival-performers": "Masked festival dancers seated with attendants in woven dress",
  "gallery-highland-valley": "Low sun over a broad green valley with mist along its floor",
  "gallery-masked-dancers": "Dancers in fierce green, blue and yellow festival masks",
  "gallery-paro-taktsang-valley": "Taktsang Monastery with prayer flags strung across the gorge",
  "gallery-paro-taktsang": "Taktsang Monastery on its cliff in warm afternoon light",
  "gallery-thimphu-valley": "Thimphu at dusk with the valley lit below the mountains",
  "hero-bumthang-mobile": "A monk in red robes at a richly painted temple doorway",
  "hero-bumthang": "Masked dancers gathered under a yellow canopy at a festival",
  "hero-paro-mobile": "Taktsang Monastery high on its cliff under a deep blue sky",
  "hero-paro": "Prayer flags blowing in front of Taktsang Monastery",
  "hero-phobjikha-mobile": "Two black-necked cranes standing in a misty marsh",
  "hero-punakha-mobile": "Punakha Dzong behind purple jacaranda blossom beside the river",
  "hero-punakha": "Punakha Dzong and flowering jacarandas on a bend of the river",
  "hero-thimphu-mobile": "A monk in red robes sitting above the city of Thimphu",
  "hero-thimphu": "The National Memorial Chorten in Thimphu under a wide patterned sky",
  "extra-image-cover": "A monk stepping through a painted doorway in a white stone wall",
  "extra-image-parot1": "The full height of the cliff below Taktsang Monastery",
  "extra-image-tours-bk": "Illustration of a dzong above layered green hills",
};

/** Where a wide crop should sit. The Gasa photo holds royal portraits: no text is set over them. */
const FOCUS: Record<string, string> = { "destinations-mobile-view-gasa": "50% 0%", "destinations-trashigang": "72% 50%", "destinations-trongsa": "80% 50%", "destinations-zhemgang": "38% 50%", "destinations-lhuentse": "70% 50%", "destinations-samtse": "62% 50%" };

const CARD_FOCUS: Record<string, string> = { ...FOCUS, "destinations-mobile-view-gasa": "50% 100%" };

const describe = ({ stock, ...r }: Raw): Media => ({ ...r, credit: stock && (credits as Record<string, Credit>)[r.id], focus: FOCUS[r.id], cardFocus: CARD_FOCUS[r.id], alt: ALT[r.id] ?? r.name.replace(/[-_]+/g, " ") });

export function media(id: string): Media {
  const hit = all[id];
  if (!hit) throw new Error(`Unknown image "${id}". Run "npm run content" and check src/content/generated/media.json.`);
  return describe(hit);
}

/** Photos dropped into Image/destinations or Image/hero are picked up by place name. */
export function placeMedia(slug: string, shape: "wide" | "tall"): Media | null {
  const picks: Record<string, [wide: string, tall: string]> = {
    paro: ["hero-paro", "destinations-mobile-view-paro"],
    thimphu: ["gallery-thimphu-valley", "hero-thimphu-mobile"],
    punakha: ["hero-punakha", "hero-punakha-mobile"],
    phobjikha: ["destinations-phobjikha", "hero-phobjikha-mobile"],
    bumthang: ["hero-bumthang", "hero-bumthang-mobile"],
    gasa: ["destinations-mobile-view-gasa", "destinations-mobile-view-gasa"],
  };
  const order = shape === "wide" ? [`hero-${slug}`, `destinations-${slug}`, `destinations-mobile-view-${slug}`] : [`destinations-mobile-view-${slug}`, `hero-${slug}-mobile`, `destinations-${slug}`, `hero-${slug}`];
  const id = [picks[slug]?.[shape === "wide" ? 0 : 1], ...order].find((x) => x && all[x]);
  return id ? describe(all[id]) : null;
}

const HIDDEN = new Set(["extra-image-tours-bk", "destinations-mobile-view-phobjikha", "gallery-paro-taktsang"]);
const NEAR_DUPLICATES = new Set(["destinations-mobile-view-punakha", "gallery-dochula-chortens", "hero-bumthang-mobile", "gallery-masked-dancers"]);

/** Every usable photo, new arrivals included. */
export const galleryMedia = (): Media[] => Object.values(all).filter((m) => !HIDDEN.has(m.id) && !NEAR_DUPLICATES.has(m.id)).map(describe);

/** Photos on the site that need a credit. One replaced by our own photo drops out by itself. */
export const creditedMedia = () => Object.values(all).map(describe).filter((m): m is Media & { credit: Credit } => Boolean(m.credit));
