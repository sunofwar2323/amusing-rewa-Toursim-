"use client";

import Link from "@/components/site/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CloseIcon, MenuIcon } from "./icons";
import { useT } from "@/i18n/client";
import { barePath } from "@/i18n/locales";
import { Logo } from "./Logo";
import { LanguageMenu } from "./LanguageMenu";
import { NavFold, NavGroup } from "./NavGroup";

type Item = { href: string; label: string };

export function Header({ name, nav, about }: { name: string; nav: Item[]; about: Item[] }) {
  const t = useT();
  const path = barePath(usePathname());
  const menu = useRef<HTMLDialogElement>(null);
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 40);
      if (Math.abs(y - last) > 6) { setAway(y > last && y > 500); last = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = (href: string) => (path === href || path.startsWith(href + "/") ? ("page" as const) : undefined);
  const close = () => menu.current?.close();

  return (
    <header className={`header${stuck ? " stuck" : ""}${away ? " away" : ""}`}>
      <Link href="/" className="brand"><Logo name={name} on="auto" /></Link>
      <nav className="nav" aria-label={t("Main")}>
        {nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>)}
        <NavGroup label={t("About Us")} items={about} path={path} />
      </nav>
      <div className="header-end">
        <LanguageMenu path={path} />
        <Link href="/plan" className="btn">{t("Plan your trip")} <ArrowRight /></Link>
        <button type="button" className="menu-btn" aria-label={t("Open menu")} onClick={() => menu.current?.showModal()}><MenuIcon /></button>
      </div>
      <dialog ref={menu} className="menu night" aria-label={t("Menu")} data-lenis-prevent>
        <div className="contours" />
        <div className="menu-top">
          <Link href="/" className="brand" onClick={close}><Logo name={name} on="dark" /></Link>
          <button type="button" className="menu-btn" aria-label={t("Close menu")} onClick={close}><CloseIcon /></button>
        </div>
        <nav aria-label={t("Mobile")}>
          {nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={close}>{n.label}</Link>)}
          <NavFold key={path} label={t("About Us")} items={about} path={path} onPick={close} />
          <Link href="/plan" className="btn light" style={{ fontSize: "1rem" }} onClick={close}>{t("Plan your trip")} <ArrowRight /></Link>
        </nav>
      </dialog>
    </header>
  );
}
