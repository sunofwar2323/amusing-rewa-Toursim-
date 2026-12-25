"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Shot } from "@/lib/slots";
import { ArrowLeft, ArrowRight, CloseIcon } from "./icons";
import { Slot } from "./Slot";
import { useT } from "@/i18n/client";

export function Lightbox({ photos }: { photos: Shot[] }) {
  const t = useT();
  const box = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0), [open, setOpen] = useState(false);
  const go = (n: number) => setI((x) => (x + n + photos.length) % photos.length);
  const now = photos[i];
  return (
    <>
      <ul className="masonry">
        {photos.map((p, n) => <li key={p.id}><button type="button" aria-label={t("Enlarge: {photo}", { photo: p.alt })} onClick={() => { setI(n); setOpen(true); box.current?.showModal(); }}><Slot shot={p} alt="" sizes="(max-width: 700px) 50vw, 33vw" /></button></li>)}
      </ul>
      <dialog ref={box} className="lightbox night" aria-label={t("Photograph")} data-lenis-prevent onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && box.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
        {open && <figure>{now.src ? <Image key={now.id} src={now.src} alt={now.alt} width={now.width} height={now.height} sizes="92vw" quality={75} style={{ width: `min(92vw, ${(80 * now.width / now.height).toFixed(1)}dvh)`, aspectRatio: now.width / now.height }} {...(now.blur ? { placeholder: "blur" as const, blurDataURL: now.blur } : {})} /> : <div className="lightbox-empty" style={{ width: `min(92vw, ${(74 * now.width / now.height).toFixed(1)}dvh)` }}><Slot shot={now} sizes="92vw" /></div>}<figcaption aria-live="polite">{now.alt}</figcaption></figure>}
        <button type="button" className="icon-btn prev" aria-label={t("Previous photograph")} onClick={() => go(-1)}><ArrowLeft /></button>
        <button type="button" className="icon-btn next" aria-label={t("Next photograph")} onClick={() => go(1)}><ArrowRight /></button>
        <button type="button" className="icon-btn close" aria-label={t("Close")} onClick={() => box.current?.close()}><CloseIcon /></button>
      </dialog>
    </>
  );
}
