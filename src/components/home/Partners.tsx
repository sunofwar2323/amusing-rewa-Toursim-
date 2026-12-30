import Image from "next/image";
import { PARTNERS } from "@/content/partners";
import { getT } from "@/i18n/server";

export async function Partners() {
  const t = await getT();
  return (
    <section className="section wrap" id="partners">
      <div className="head"><h2 data-reveal>{t("Our key partners")}</h2><p className="lead soft" data-reveal>{t("Bhutan’s tourism authority, its two airlines, and the associations of guides and tour operators.")}</p></div>
      <ul className="partners">
        {PARTNERS.map((p, i) => (
          <li key={p.logo} data-reveal style={{ "--i": i } as React.CSSProperties}>
            <a href={p.href} target="_blank" rel="noopener">
              <span className="partner-logo"><Image src={`/partners/${p.logo}.webp`} alt="" width={p.width} height={p.height} unoptimized style={{ width: p.show }} /></span>
              <strong>{t(p.name)}</strong><span className="soft">{p.at}</span><span className="vh"> {t("(opens in a new tab)")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
