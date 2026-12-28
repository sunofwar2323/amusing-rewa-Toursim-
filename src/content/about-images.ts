/**
 * Every picture on the About pages, in one place.
 *
 * To add a photo: save it in public/ under the path given in `src`. The placeholder
 * disappears by itself. .jpg, .jpeg, .png, .webp and .avif all work, whichever ending is written here.
 * To use another file: change `src`.
 *
 * ratio     the shape it is shown in, [width, height]. Photos are cropped to fit, never stretched.
 * alt       what the photo shows, read aloud by screen readers. Rewrite it to match the real photo,
 *           then add its translation to src/i18n/zh.json and ja.json.
 * position  optional: which part stays visible when cropped, for example "50% 20%".
 * fallback  optional: a photo already on the site, shown until the new one arrives.
 */
export type ImageSlot = { src: string; ratio: [number, number]; alt: string; position?: string; fallback?: string };

const slots = {
  /* About the Company */
  companyHero: { src: "/images/about/company-hero.jpg", ratio: [16, 9], alt: "Bhutan’s mountains and valleys", fallback: "hero-thimphu-mobile", position: "50% 80%" },
  companyStory: { src: "/images/about/company-story.jpg", ratio: [3, 2], alt: "Amusing Rewa Travels logo: a plane and ribbon above snowy mountains" },
  journeyCultural: { src: "/images/about/journey-cultural.jpg", ratio: [4, 5], alt: "Masked dancers gathered under a yellow canopy at a festival" },
  journeyLuxury: { src: "/images/about/journey-luxury.jpg", ratio: [4, 5], alt: "A luxury stay in Bhutan", fallback: "hero-punakha-mobile", position: "50% 60%" },
  journeySpiritual: { src: "/images/about/journey-spiritual.jpg", ratio: [4, 5], alt: "A spiritual retreat in Bhutan", fallback: "hero-bumthang-mobile", position: "50% 75%" },
  journeyAdventure: { src: "/images/about/journey-adventure.jpg", ratio: [4, 5], alt: "An adventure in the Himalayas", fallback: "destinations-mobile-view-gasa", position: "50% 60%" },

  /* About the Founder */
  founderPortrait: { src: "/images/about/founder-portrait.jpg", ratio: [4, 5], alt: "Portrait of Trasel Tashi Dema, founder of Amusing Rewa Travels", position: "50% 20%" },
  timelineChina: { src: "/images/about/timeline-china.jpg", ratio: [3, 4], alt: "Trasel Tashi Dema at a lit school gateway in Jimei, Xiamen, at dusk" },
  timelineBhutan: { src: "/images/about/timeline-bhutan.jpg", ratio: [3, 4], alt: "A guide in a kira with two guests beside a statue of a man in a gho" },
  timelineHospitality: { src: "/images/about/timeline-hospitality.jpg", ratio: [3, 4], alt: "Trasel Tashi Dema beneath the Nobu sign at Atlantis, The Palm, Dubai" },
  timelineAustralia: { src: "/images/about/timeline-australia.jpg", ratio: [3, 4], alt: "Trasel Tashi Dema in chef’s whites, holding a plate of small cakes" },
  compassionMonastery: { src: "/images/about/compassion-monastery.jpg", ratio: [4, 3], alt: "Monks of all ages in a monastery hall, behind a delivery of blankets and bedding" },
  compassionMonks: { src: "/images/about/compassion-monks.jpg", ratio: [3, 4], alt: "A woman in a kira kneeling beside young monks in front of their monastery" },
  ceoPortrait: { src: "/images/about/ceo-portrait.jpg", ratio: [4, 5], alt: "Portrait of Karma Chophel, Chief Executive Officer of Amusing Rewa Travels", position: "50% 20%" },

  /* Our Team (the founder and CEO portraits are above) */
  teamAccounts: { src: "/images/about/team-accounts.jpg", ratio: [4, 5], alt: "A person in a purple jacket and red woven sash, in a dzong courtyard" },
  contactShanghai: { src: "/images/about/contact-shanghai-dayu.jpg", ratio: [4, 5], alt: "A person in an orange jacket and knitted hat, seen through a red doorway", position: "50% 45%" },
  contactLondon: { src: "/images/about/contact-london.jpg", ratio: [4, 5], alt: "Ms Rachel on a long drive leading to a castle", position: "62% 50%" },

  /* Charity and Foundation */
  charityHero: { src: "/images/about/charity-hero.jpg", ratio: [3, 4], alt: "A woman in Bhutanese dress with her arms around two young monks, under prayer flags" },
  charityParcels: { src: "/images/about/charity-parcels.jpg", ratio: [4, 3], alt: "Paper parcels with handwritten greetings, beside a row of gift bags" },
  charityGifts: { src: "/images/about/charity-gifts.jpg", ratio: [4, 3], alt: "Four young monks sitting with their parcels and gift bags" },
  charityBedding: { src: "/images/about/charity-bedding.jpg", ratio: [3, 4], alt: "Four smiling young monks behind new blankets and bedding" },
  charityColours: { src: "/images/about/charity-colours.jpg", ratio: [3, 4], alt: "Four young monks outdoors, each holding up a brightly coloured gift" },

  /* Visitors’ Memories */
  memoriesHero: { src: "/images/about/memories-hero.jpg", ratio: [16, 9], alt: "Two people in Bhutanese dress walking along a garden road", position: "50% 55%" },
  momentTigersNest: { src: "/images/about/moment-tigers-nest.jpg", ratio: [1, 1], alt: "Four people on a red bench, with Tiger’s Nest on the cliff behind", position: "50% 85%" },
  momentPunakha: { src: "/images/about/moment-punakha-dzong.jpg", ratio: [1, 1], alt: "Six women waving beside the river, with Punakha Dzong behind", position: "36% 50%" },
  momentFestival: { src: "/images/about/moment-festival.jpg", ratio: [1, 1], alt: "Seven women in bright kiras giving a thumbs up", position: "50% 95%" },
  momentPass: { src: "/images/about/moment-mountain-pass.jpg", ratio: [1, 1], alt: "Three people on a hillside path, one holding an umbrella", position: "50% 85%" },
  momentFood: { src: "/images/about/moment-local-food.jpg", ratio: [1, 1], alt: "Four people having tea on a terrace beside a traditional white building", position: "0% 50%" },
  momentMonastery: { src: "/images/about/moment-monastery.jpg", ratio: [1, 1], alt: "Two women at the viewpoint across from Tiger’s Nest" },
} satisfies Record<string, ImageSlot>;

/** The photo wall on Visitors’ Memories, in order. Add or remove lines freely; mixed shapes look best. */
export const GALLERY: ImageSlot[] = [
  { src: "/images/about/gallery-01.jpg", ratio: [4, 5], alt: "A large group with hands joined on the steps of a temple" },
  { src: "/images/about/gallery-02.jpg", ratio: [3, 2], alt: "A family sitting with a monk in front of a painted doorway" },
  { src: "/images/about/gallery-12.jpg", ratio: [4, 3], alt: "Two women laughing on a suspension bridge hung with prayer flags" },
  { src: "/images/about/gallery-04.jpg", ratio: [4, 5], alt: "Two people on a stone path beneath tall white walls" },
  { src: "/images/about/gallery-13.jpg", ratio: [3, 4], alt: "A couple in Bhutanese dress and white scarves on monastery steps" },
  { src: "/images/about/gallery-08.jpg", ratio: [3, 2], alt: "A man photographing a woman in a wide green valley" },
  { src: "/images/about/gallery-07.jpg", ratio: [1, 1], alt: "Two boys in ghos beside a stone wall" },
  { src: "/images/about/gallery-14.jpg", ratio: [9, 8], alt: "A large group gathered in front of a building with carved pillars" },
  { src: "/images/about/gallery-09.jpg", ratio: [4, 5], alt: "Two people wearing white scarves in a richly painted room" },
  { src: "/images/about/gallery-06.jpg", ratio: [2, 3], alt: "Three women giving a thumbs up, with Tiger’s Nest behind" },
  { src: "/images/about/gallery-10.jpg", ratio: [4, 5], alt: "Two people on a wooden footbridge in a green valley" },
  { src: "/images/about/gallery-15.jpg", ratio: [3, 4], alt: "A man in a gho and white scarf in front of painted scrolls" },
  { src: "/images/about/gallery-16.jpg", ratio: [1, 1], alt: "Two women with palms together above a green valley" },
  { src: "/images/about/gallery-17.jpg", ratio: [3, 4], alt: "Two monks in orange robes cutting a cake" },
  { src: "/images/about/gallery-18.jpg", ratio: [4, 5], alt: "Two women smiling, one in Bhutanese dress" },
  { src: "/images/about/gallery-11.jpg", ratio: [4, 5], alt: "A family in Bhutanese dress around an outdoor table" },
];

export type SlotName = keyof typeof slots;
export const SLOTS: Record<SlotName, ImageSlot> = slots;
