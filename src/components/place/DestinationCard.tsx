import Link from "@/components/site/Link";
import { ViewTransition } from "react";
import type { Destination } from "@/lib/content";
import { Photo } from "@/components/site/Photo";
import { getT } from "@/i18n/server";

export async function DestinationCard({ d, i = 0 }: { d: Destination; i?: number }) {
  const t = await getT();
  return (
    <Link href={`/destinations/${d.slug}`} className={`d-card${d.tall ? "" : " no-photo"}`} data-reveal style={{ "--i": i % 4 } as React.CSSProperties}>
      {d.tall ? <ViewTransition name={`place-${d.slug}`} share="morph" default="none"><Photo media={d.tall} position={d.tall.cardFocus} alt="" sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 25vw" /></ViewTransition> : <div className="contours" style={{ backgroundPosition: `${(d.slug.length * 37) % 100}% ${(d.name.charCodeAt(1) * 13) % 100}%` }} />}
      <div className="text"><h3>{t(d.name)}</h3><p>{t(d.line)}</p></div>
    </Link>
  );
}
