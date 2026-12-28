import { SITE } from "@/lib/site";
import { getT } from "@/i18n/server";

/** The company's official contact details, from business-details.md. */
export async function ContactFacts() {
  const t = await getT(), { email, whatsapp, phone, address, postcode } = SITE.contact;
  return (
    <dl className="facts contact-facts">
      {email && <div><dt>{t("Email")}</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
      {whatsapp && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>{whatsapp}</a></dd></div>}
      {phone && <div><dt>{t("Phone")}</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></dd></div>}
      {address && <div><dt>{t("Address")}</dt><dd>{t(address)}</dd></div>}
      {postcode && <div><dt>{t("Post code")}</dt><dd>{postcode}</dd></div>}
    </dl>
  );
}
