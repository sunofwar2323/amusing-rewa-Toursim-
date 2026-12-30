import Image from "next/image";
import { handle, SITE } from "@/lib/site";
import { getT } from "@/i18n/server";

/** The company's official contact details, from business-details.md. */
export async function ContactFacts() {
  const t = await getT(), { email, email2, whatsapp, wechat, tiktok, phone, address, postcode } = SITE.contact;
  return (
    <dl className="facts contact-facts">
      {email && <div><dt>{t("Email")}</dt><dd><a href={`mailto:${email}`}>{email}</a>{email2 && <><br /><a href={`mailto:${email2}`}>{email2}</a></>}</dd></div>}
      {whatsapp && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>{whatsapp}</a></dd></div>}
      {wechat && <div><dt>{t("WeChat")}</dt><dd className="wechat-code"><Image src={wechat} alt={t("WeChat QR code for Amusing Rewa Travels")} width={602} height={602} unoptimized /><span>{t("Scan our QR code")}</span></dd></div>}
      {tiktok && <div><dt>TikTok</dt><dd><a href={tiktok} target="_blank" rel="noopener">{handle(tiktok)}</a></dd></div>}
      {phone && <div><dt>{t("Phone")}</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></dd></div>}
      {address && <div><dt>{t("Address")}</dt><dd>{t(address)}</dd></div>}
      {postcode && <div><dt>{t("Post code")}</dt><dd>{postcode}</dd></div>}
    </dl>
  );
}
