"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Media } from "@/lib/media";
import { ArrowLeft, ArrowRight } from "@/components/site/icons";
import { useT } from "@/i18n/client";

type Ring = { turn: (n: number) => void; destroy: () => void };

/** The photo strip is real, scrollable content; the 3D ring replaces it where WebGL and motion are welcome. */
export function Panorama({ shots }: { shots: Media[] }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), ring = useRef<Ring>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      import("./panorama-scene").then(({ mountPanorama }) => {
        if (gone || !canvas.current) return;
        try { ring.current = mountPanorama(canvas.current, shots, () => setLive(true)); } catch { /* the strip stays */ }
      });
    }, { rootMargin: "700px" });
    near.observe(box.current!);
    return () => { gone = true; near.disconnect(); ring.current?.destroy(); };
  }, [shots]);

  return (
    <div ref={box} className={`panorama${live ? " live" : ""}`}>
      <canvas ref={canvas} aria-hidden="true" />
      <ul className="strip" tabIndex={live ? -1 : 0} aria-label={t("Photographs of Bhutan")}>
        {shots.map((s) => <li key={s.id}><Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="320px" quality={60} /></li>)}
      </ul>
      {live && (
        <div className="panorama-controls">
          <button type="button" className="icon-btn" aria-label={t("Turn left")} onClick={() => ring.current?.turn(1)}><ArrowLeft /></button>
          <span>{t("Drag to look around")}</span>
          <button type="button" className="icon-btn" aria-label={t("Turn right")} onClick={() => ring.current?.turn(-1)}><ArrowRight /></button>
        </div>
      )}
    </div>
  );
}
