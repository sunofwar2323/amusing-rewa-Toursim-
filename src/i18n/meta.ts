import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import type { Media } from "@/lib/media";
import { LOCALES, localeOf, localPath } from "./locales";
import { getT } from "./server";

/** Canonical address and language alternates for one page. */
export async function pageMeta({ path, title, description, image }: { path: string; title: string; description: string; image?: Media | null }): Promise<Metadata> {
  const t = await getT();
  return {
    title: t(title), description: t(description),
    alternates: { canonical: localPath(t.lang, path), languages: { ...Object.fromEntries(LOCALES.map((l) => [l.html, localPath(l.code, path)])), "x-default": path } },
    openGraph: { type: "website", siteName: SITE.name, locale: localeOf(t.lang).og, url: localPath(t.lang, path), images: [image ? { url: image.src, width: image.width, height: image.height, alt: t(image.alt) } : { url: "/og.jpg", width: 1200, height: 630, alt: t("Punakha Dzong beside the river, Bhutan") }] },
  };
}
