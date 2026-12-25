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
  timelineChina: { src: "/images/about/timeline-china.jpg", ratio: [3, 2], alt: "Student days at Huaqiao University in Xiamen" },
  timelineBhutan: { src: "/images/about/timeline-bhutan.jpg", ratio: [3, 2], alt: "Welcoming Chinese-speaking travellers to Bhutan" },
  timelineHospitality: { src: "/images/about/timeline-hospitality.jpg", ratio: [3, 2], alt: "Working in luxury hospitality" },
  timelineAustralia: { src: "/images/about/timeline-australia.jpg", ratio: [3, 2], alt: "Studying and cooking in Australia" },
  compassionMonastery: { src: "/images/about/compassion-monastery.jpg", ratio: [3, 2], alt: "A remote monastery in the mountains of Bhutan" },
  compassionMonks: { src: "/images/about/compassion-monks.jpg", ratio: [4, 5], alt: "Bringing food and clothing to young monks" },
  ceoPortrait: { src: "/images/about/ceo-portrait.jpg", ratio: [4, 5], alt: "Portrait of Karma Chophel, Chief Executive Officer of Amusing Rewa Travels", position: "50% 20%" },

  /* Visitors’ Memories */
  memoriesHero: { src: "/images/about/memories-hero.jpg", ratio: [16, 9], alt: "Two people in Bhutanese dress walking along a garden road", position: "50% 55%" },
  momentTigersNest: { src: "/images/about/moment-tigers-nest.jpg", ratio: [4, 5], alt: "Four people on a red bench, with Tiger’s Nest on the cliff behind" },
  momentPunakha: { src: "/images/about/moment-punakha-dzong.jpg", ratio: [4, 5], alt: "A large group with hands joined on the steps of a temple" },
  momentFestival: { src: "/images/about/moment-festival.jpg", ratio: [4, 5], alt: "A boy in a gho beside a stone wall" },
  momentPass: { src: "/images/about/moment-mountain-pass.jpg", ratio: [4, 5], alt: "Three people on a hillside path, one holding an umbrella" },
  momentFood: { src: "/images/about/moment-local-food.jpg", ratio: [4, 5], alt: "A family in Bhutanese dress around an outdoor table" },
  momentMonastery: { src: "/images/about/moment-monastery.jpg", ratio: [4, 5], alt: "Two women at the viewpoint across from Tiger’s Nest" },
} satisfies Record<string, ImageSlot>;

/** The photo wall on Visitors’ Memories, in order. Add or remove lines freely; mixed shapes look best. */
export const GALLERY: ImageSlot[] = [
  { src: "/images/about/gallery-01.jpg", ratio: [4, 5], alt: "A large group with hands joined on the steps of a temple" },
  { src: "/images/about/gallery-02.jpg", ratio: [3, 2], alt: "A family sitting with a monk in front of a painted doorway" },
  { src: "/images/about/gallery-03.jpg", ratio: [1, 1], alt: "Two people in Bhutanese dress walking along a garden road" },
  { src: "/images/about/gallery-04.jpg", ratio: [4, 5], alt: "Two people on a stone path beneath tall white walls" },
  { src: "/images/about/gallery-05.jpg", ratio: [4, 5], alt: "Three people on a hillside path, one holding an umbrella" },
  { src: "/images/about/gallery-06.jpg", ratio: [2, 3], alt: "Three women giving a thumbs up, with Tiger’s Nest behind" },
  { src: "/images/about/gallery-07.jpg", ratio: [1, 1], alt: "Two boys in ghos beside a stone wall" },
  { src: "/images/about/gallery-08.jpg", ratio: [3, 2], alt: "A man photographing a woman in a wide green valley" },
  { src: "/images/about/gallery-09.jpg", ratio: [4, 5], alt: "Two people wearing white scarves in a richly painted room" },
  { src: "/images/about/gallery-10.jpg", ratio: [4, 5], alt: "Two people on a wooden footbridge in a green valley" },
];

export type SlotName = keyof typeof slots;
export const SLOTS: Record<SlotName, ImageSlot> = slots;
