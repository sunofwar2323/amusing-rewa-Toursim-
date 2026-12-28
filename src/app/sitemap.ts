import type { MetadataRoute } from "next";
import { destinations, journeys } from "@/lib/content";
import { LOCALES, localPath } from "@/i18n/locales";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/journeys", "/destinations", "/experiences", "/trekking", "/festivals", "/bhutan", "/travel-guide", "/travel-guide/visa-and-fees", "/travel-guide/questions", "/gallery", "/photo-credits", "/about", "/about/founder", "/about/team", "/about/charity", "/about/memories", "/plan"];
  return [...pages, ...journeys.map((j) => `/journeys/${j.slug}`), ...destinations.map((d) => `/destinations/${d.slug}`)].flatMap((p) => {
    const at = (code: (typeof LOCALES)[number]["code"]) => SITE.url + (p || code !== "en" ? localPath(code, p || "/") : "");
    const languages = Object.fromEntries(LOCALES.map((l) => [l.html, at(l.code)]));
    return LOCALES.map((l) => ({ url: at(l.code), priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8, alternates: { languages } }));
  });
}
