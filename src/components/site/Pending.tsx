import { SITE } from "@/lib/site";
import { getT } from "@/i18n/server";

/** Marks company information that has not been supplied. Hidden with NEXT_PUBLIC_SHOW_PENDING=false. */
export async function Pending({ what, file }: { what: string; file?: string }) {
  const t = await getT();
  if (!SITE.showPending) return null;
  return <div className="pending"><strong>{t("To be supplied")}</strong>{t(what)}{file && <>{". "}{t("File to add:")} <code>Details/{file}</code></>}</div>;
}
