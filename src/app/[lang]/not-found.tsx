import Link from "@/components/site/Link";
import { ArrowRight } from "@/components/site/icons";
import { PhotoHero } from "@/components/site/PhotoHero";
import { media } from "@/lib/media";
import { getT } from "@/i18n/server";

export const generateMetadata = async () => ({ title: (await getT())("Page not found") });
export default async function NotFound() {
  const t = await getT();
  return <PhotoHero title="This path ends here" lead="The page has moved or never existed. The valleys are still where they were." image={media("gallery-countryside-mountains")}><div className="btn-row"><Link href="/destinations" className="btn light">{t("Open the map")} <ArrowRight /></Link><Link href="/journeys" className="btn line">{t("See the journeys")}</Link></div></PhotoHero>;
}
