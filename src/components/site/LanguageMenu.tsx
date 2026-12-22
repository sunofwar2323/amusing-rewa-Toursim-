"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/i18n/client";
import { LOCALES, localeOf, localPath } from "@/i18n/locales";
import { Globe } from "./icons";

/** Opens the page being read in another language. */
export function LanguageMenu({ path }: { path: string }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", away); document.addEventListener("focusin", away); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("focusin", away); document.removeEventListener("keydown", key); };
  }, [open]);

  // Plain links: a full load swaps every part of the page, <html lang> included.
  const keep = (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.href += window.location.search + window.location.hash; };
  return (
    <div className="lang" ref={box}>
      <button ref={button} type="button" className="lang-btn" aria-expanded={open} aria-controls="languages" onClick={() => setOpen(!open)}>
        <Globe /><span className="vh">{t("Language")}: </span><span className="lang-now">{localeOf(t.lang).short}</span>
      </button>
      <ul id="languages" hidden={!open}>
        {LOCALES.map((l) => <li key={l.code}><a href={localPath(l.code, path)} lang={l.html} hrefLang={l.html} aria-current={l.code === t.lang || undefined} onClick={keep}>{l.name}</a></li>)}
      </ul>
    </div>
  );
}
