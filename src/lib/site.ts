import company from "@/content/generated/company.json";

type Fields = Record<string, string>;
export type CompanyDoc = {
  title: string | null;
  intro: string[];
  fields: Fields;
  sections: { title: string; paragraphs: string[]; items: string[]; fields: Fields }[];
};
type Company = Record<"profile" | "story" | "journey" | "business" | "policies", CompanyDoc | null>;

/** Filled from Details/ (company-profile.md, brand-story.md, ...). Null until the file exists. */
export const COMPANY = company as unknown as Company;

const field = (...keys: string[]) => {
  const docs = [COMPANY.business, COMPANY.profile].filter((d) => d !== null);
  for (const d of docs) for (const f of [d.fields, ...d.sections.map((s) => s.fields)]) for (const k of keys) if (f[k]) return f[k];
  return null;
};

export const SITE = {
  name: field("name", "company name", "trading name") ?? "Amusing Rewa Travels",
  short: "Amusing Rewa",
  description: "Private journeys across Bhutan: cliffside monasteries, river valleys, festivals and high trails, planned day by day.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  /** Search engines are kept out until a real address is configured. */
  live: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  /** Shows marked "to be supplied" blocks where company details are missing. */
  showPending: process.env.NEXT_PUBLIC_SHOW_PENDING !== "false",
  contact: {
    email: field("email", "e-mail"),
    /** Shown beside the main address. The Plan your trip form is delivered to the main one only. */
    email2: field("second email"),
    phone: field("phone", "telephone", "mobile"),
    whatsapp: field("whatsapp"),
    /** Picture in public/ that WeChat users scan. WeChat has no web link that opens a chat. */
    wechat: field("wechat qr code"),
    tiktok: field("tiktok"),
    address: field("address", "office", "office address"),
    postcode: field("post code", "postcode", "postal code"),
    licence: field("licence", "license", "licence number", "tour operator licence"),
  },
};

/** "@name" from a social media address. */
export const handle = (url: string) => url.replace(/\/$/, "").split("/").pop()!;

/** The "About Us" dropdown. */
export const ABOUT = [
  { href: "/about", label: "About the Company" },
  { href: "/about/founder", label: "About the Founder" },
  { href: "/about/team", label: "Our Team" },
  { href: "/about/charity", label: "Charity and Foundation" },
  { href: "/about/memories", label: "Visitors’ Memories" },
];

export const NAV = [
  { href: "/journeys", label: "Journeys" },
  { href: "/destinations", label: "Destinations" },
  { href: "/experiences", label: "Experiences" },
  { href: "/bhutan", label: "Bhutan" },
  { href: "/travel-guide", label: "Travel guide" },
];
