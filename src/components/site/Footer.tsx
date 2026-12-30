import { Logo } from "./Logo";
import Link from "@/components/site/Link";
import { ABOUT, handle, NAV, SITE } from "@/lib/site";
import { ArrowRight, TikTokIcon } from "./icons";
import { Pending } from "./Pending";
import { getT } from "@/i18n/server";

const MORE = [
  { href: "/trekking", label: "Trekking" }, { href: "/festivals", label: "Festivals" }, { href: "/gallery", label: "Photographs" },
  { href: "/travel-guide/visa-and-fees", label: "Visa and fees" }, { href: "/travel-guide/questions", label: "Questions" },
];

export async function Footer() {
  const t = await getT();
  const { email, email2, phone, whatsapp, wechat, tiktok, address, postcode, licence } = SITE.contact;
  const any = email || phone || whatsapp || address;
  return (
    <footer className="footer night">
      <div className="contours" />
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo name={SITE.name} on="dark" />
            <p className="soft" style={{ marginTop: "0.8rem" }}>{t("Private journeys in Bhutan.")}</p>
            <Link href="/plan" className="link" style={{ marginTop: "1.2rem" }}>{t("Plan your trip")} <ArrowRight /></Link>
          </div>
          <div><h3>{t("Explore")}</h3><ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{t(n.label)}</Link></li>)}</ul></div>
          <div><h3>{t("Prepare")}</h3><ul>{MORE.map((n) => <li key={n.href}><Link href={n.href}>{t(n.label)}</Link></li>)}</ul></div>
          <div><h3>{t("About Us")}</h3><ul>{ABOUT.map((n) => <li key={n.href}><Link href={n.href}>{t(n.label)}</Link></li>)}</ul></div>
          <div>
            <h3>{t("Contact")}</h3>
            {any ? (
              <ul>
                {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
                {email2 && <li><a href={`mailto:${email2}`}>{email2}</a></li>}
                {phone && <li><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></li>}
                {whatsapp && <li><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>WhatsApp {whatsapp}</a></li>}
                {wechat && <li><Link href="/about/team#contact">{t("WeChat QR code")}</Link></li>}
                {tiktok && <li><a href={tiktok} target="_blank" rel="noopener" className="social"><TikTokIcon />TikTok {handle(tiktok)}</a></li>}
                {address && <li>{t(address)}{postcode && <><br />{t("Post code")} {postcode}</>}</li>}
              </ul>
            ) : <Pending what="Email, phone and address" />}
          </div>
        </div>
        <div className="footer-base">
          <span>© {SITE.name}{licence && `. ${t("Licence {number}", { number: licence })}`}</span>
          <span>{t("Entry rules, fees and festival dates change. Confirm them before you book.")}</span>
          <Link href="/photo-credits">{t("Photo credits")}</Link>
        </div>
      </div>
    </footer>
  );
}
