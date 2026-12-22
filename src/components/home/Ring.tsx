"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "@/components/site/Link";
import { useRef, type CSSProperties, type ReactNode } from "react";
import type { Media } from "@/lib/media";
import { Photo } from "@/components/site/Photo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Experience cards on an orbit that turns with the scroll. */
export function Ring({ items, children }: { items: { slug: string; title: string; image: Media }[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(root.current, { "--turn": "-50deg" }, { "--turn": "70deg", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      gsap.fromTo(root.current, { "--open": 0.45 }, { "--open": 1, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: 0.6 } });
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <div className="ring" ref={root}>
      <div className="ring-centre">{children}</div>
      <ul>
        {items.map((it, i) => (
          <li key={it.slug} style={{ "--k": i / items.length } as CSSProperties}>
            <Link href={`/experiences#${it.slug}`}><Photo media={it.image} alt="" sizes="(max-width: 700px) 40vw, 260px" fill /><span>{it.title}</span></Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
