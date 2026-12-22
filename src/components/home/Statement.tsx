"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Large text that inks in word by word as it is read. */
export function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".w", { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 52%", scrub: 0.3 } });
    });
    return () => mm.revert();
  }, { scope: ref });
  return <p ref={ref} className="statement">{/[\u3040-\u30ff\u4e00-\u9fff]/.test(text)
    ? Array.from(text, (c, i) => <span key={i} className="w">{c}</span>)
    : text.split(" ").map((w, i) => <span key={i}><span className="w">{w}</span>{" "}</span>)}</p>;
}
