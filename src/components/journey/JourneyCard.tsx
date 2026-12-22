import Link from "@/components/site/Link";
import { ViewTransition } from "react";
import type { Media } from "@/lib/media";
import { Photo } from "@/components/site/Photo";

export type JourneySummary = { slug: string; title: string; line: string; daysLabel: string; days: number; styles: string[]; where: string; tall: Media };

export function JourneyCard({ j }: { j: JourneySummary }) {
  return (
    <article className="j-card">
      <ViewTransition name={`journey-${j.slug}`} share="morph" default="none">
        <div className="pic"><Photo media={j.tall} alt="" sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span className="days">{j.daysLabel}</span></div>
      </ViewTransition>
      <h3><Link href={`/journeys/${j.slug}`}>{j.title}</Link></h3>
      <p>{j.line}</p>
      <p className="where">{j.where}</p>
    </article>
  );
}
