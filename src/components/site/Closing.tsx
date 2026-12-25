import Link from "@/components/site/Link";
import { media } from "@/lib/media";
import { ArrowRight } from "./icons";
import { Photo } from "./Photo";
import { getT } from "@/i18n/server";

export async function Closing({ title = "Start with a date and a valley.", text = "Share when you can travel, who is coming and what draws you. The itinerary and quotation follow from there.", image = "hero-thimphu-mobile", href = "/plan" }: { title?: string; text?: string; image?: string; href?: string }) {
  const t = await getT();
  return (
    <section className="closing night">
      <div className="frame" data-parallax="10"><Photo media={media(image)} sizes="100vw" alt="" /></div>
      <div className="wrap">
        <h2 data-reveal className={title.includes("\n") ? "lines" : undefined}>{t(title)}</h2>
        <p className="lead" data-reveal style={{ "--i": 1 } as React.CSSProperties}>{t(text)}</p>
        <Link href={href} className="btn light" data-reveal>{t("Plan your trip")} <ArrowRight /></Link>
      </div>
    </section>
  );
}
