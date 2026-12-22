"use client";

import { useEffect, useRef } from "react";

export function Flags() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // three.js loads after the page is usable; without WebGL the hero simply has no flags
    const start = () => import("./flags-scene").then(({ mountFlags }) => {
      if (gone || !ref.current) return;
      try { stop = mountFlags(ref.current, { still }); ref.current.classList.add("ready"); } catch { /* no WebGL */ }
    });
    const t = setTimeout(start, 350);
    return () => { gone = true; clearTimeout(t); stop?.(); };
  }, []);
  return <canvas ref={ref} className="flags" aria-hidden="true" />;
}
