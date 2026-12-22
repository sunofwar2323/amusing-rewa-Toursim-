import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Photo } from "@/components/site/Photo";
import { HOME_DESTINATIONS, STYLES } from "@/content/curation";
import { destinationBy, journeys } from "@/lib/content";
import { media } from "@/lib/media";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/plan", title: "Plan your trip to Bhutan", description: "Share your dates, group and interests, and receive a route and itemised quotation for a private journey in Bhutan." });
}

export default async function Page() {
  const t = await getT();
  const props = { journeys: journeys.map((j) => ({ slug: j.slug, title: t(j.title), daysLabel: t(j.daysLabel) })), places: HOME_DESTINATIONS.map((s) => destinationBy(s)!.name).map((id) => ({ id, label: t(id) })), styles: STYLES.map((id) => ({ id, label: t(id) })), email: SITE.contact.email };
  return (
    <div className="plan">
      <div className="plan-photo"><Photo media={media("hero-phobjikha-mobile")} alt="" fill sizes="(max-width: 960px) 100vw, 38vw" preload /></div>
      <div className="plan-body">
        <h1>{t("Plan your trip")}</h1>
        <p className="lead soft">{t("Rough answers are fine. They are enough to check a route and prepare an itemised quotation.")}</p>
        <Suspense fallback={<EnquiryForm {...props} />}><EnquiryForm {...props} fromUrl /></Suspense>
      </div>
    </div>
  );
}
