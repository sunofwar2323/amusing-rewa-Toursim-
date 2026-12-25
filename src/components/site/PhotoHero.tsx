import Link from "@/components/site/Link";
import { ViewTransition, type ReactNode } from "react";
import type { Media } from "@/lib/media";
import { SITE } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { Photo } from "./Photo";
import { Slot } from "./Slot";
import type { Shot } from "@/lib/slots";
import { localPath } from "@/i18n/locales";
import { getT } from "@/i18n/server";

type Crumb = { href: string; label: string };
type Props = { title: string; lead?: string; image?: Media | null; shot?: Shot; crumbs?: Crumb[]; morph?: string; short?: boolean; position?: string; children?: ReactNode };

export async function PhotoHero({ title, lead, image, shot, crumbs, morph, short, position, children }: Props) {
  const t = await getT();
  const photo = image && <div className="frame" data-parallax="12"><Photo media={image} alt={t(image.alt)} sizes="100vw" fill={false} preload position={position ?? image.focus} /></div>;
  return (
    <section className={`photo-hero night${image || shot?.src ? " has-photo" : ""}${short ? " short" : ""}`}>
      {photo ? (morph ? <ViewTransition name={morph} share="morph" default="none">{photo}</ViewTransition> : photo) : shot ? <div className="frame" data-parallax="12"><Slot shot={shot} sizes="100vw" preload bare /></div> : <div className="contours" />}
      <div className="wrap inner">
        {crumbs && (
          <nav aria-label={t("Breadcrumb")}><ol className="crumbs">{crumbs.map((c) => <li key={c.href}><Link href={c.href}>{t(c.label)}</Link></li>)}</ol></nav>
        )}
        <h1>{t(title)}</h1>
        {lead && <p className="lead">{t(lead)}</p>}
        {children}
      </div>
      {crumbs && (
        <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: [...crumbs.map((c) => ({ name: t(c.label), item: SITE.url + localPath(t.lang, c.href) })), { name: t(title) }].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })) }} />
      )}
    </section>
  );
}
