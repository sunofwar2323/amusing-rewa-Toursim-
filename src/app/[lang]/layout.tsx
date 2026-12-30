import type { Metadata, Viewport } from "next";
import { Archivo, Literata } from "next/font/google";
import { Motion } from "@/components/motion/Motion";
import { ChatButton } from "@/components/site/ChatButton";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/JsonLd";
import { ABOUT, NAV, SITE } from "@/lib/site";
import "@/styles/base.css";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/about.css";
import "@/styles/languages.css";
import { I18nProvider } from "@/i18n/client";
import { LOCALES, localeOf, localPath } from "@/i18n/locales";
import { clientDict, getT } from "@/i18n/server";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const literata = Literata({ subsets: ["latin"], variable: "--font-literata", display: "swap" });

export const generateStaticParams = () => LOCALES.map((l) => ({ lang: l.code }));

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
  metadataBase: new URL(SITE.url),
  title: { default: t("{name}: private journeys in Bhutan", { name: SITE.name }), template: `%s | ${SITE.name}` },
  description: t(SITE.description),
  alternates: { canonical: localPath(t.lang, "/"), languages: { ...Object.fromEntries(LOCALES.map((l) => [l.html, localPath(l.code, "/")])), "x-default": "/" } },
  openGraph: { type: "website", siteName: SITE.name, locale: localeOf(t.lang).og, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t("Punakha Dzong beside the river, Bhutan") }] },
  twitter: { card: "summary_large_image" },
  robots: SITE.live ? undefined : { index: false, follow: false },
  };
}
export const viewport: Viewport = { themeColor: "#eef1eb", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const t = await getT();
  return (
    <html lang={localeOf(t.lang).html} className={`${archivo.variable} ${literata.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>
        <I18nProvider lang={t.lang} dict={await clientDict()}>
        <a href="#main" className="skip">{t("Skip to content")}</a>
        <Header name={SITE.name} nav={NAV.map((n) => ({ ...n, label: t(n.label) }))} about={ABOUT.map((n) => ({ ...n, label: t(n.label) }))} />
        <main id="main" tabIndex={-1} style={{ outline: 0 }}>{children}</main>
        <Footer />
        {(SITE.contact.whatsapp || SITE.contact.wechat) && <ChatButton whatsapp={SITE.contact.whatsapp} wechat={SITE.contact.wechat} />}
        <Motion />
        </I18nProvider>
        <JsonLd data={{ "@type": "TravelAgency", name: SITE.name, url: SITE.url + localPath(t.lang, "/"), description: t(SITE.description), areaServed: { "@type": "Country", name: t("Bhutan") }, ...(SITE.contact.email && { email: SITE.contact.email }), ...(SITE.contact.phone && { telephone: SITE.contact.phone }), ...(SITE.contact.address && { address: SITE.contact.address }), ...(SITE.contact.tiktok && { sameAs: [SITE.contact.tiktok] }) }} />
      </body>
    </html>
  );
}
