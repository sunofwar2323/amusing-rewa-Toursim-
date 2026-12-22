"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getImageProps } from "next/image";
import Link from "@/components/site/Link";
import { useRef } from "react";
import type { Media } from "@/lib/media";
import { ArrowRight } from "@/components/site/icons";
import { Flags } from "@/components/three/Flags";
import { useT } from "@/i18n/client";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = { wide: Media; tall: Media; facts: { value: string; label: string }[] };

/**
 * One photograph (upright on phones, wide elsewhere) under a sheet of map paper with BHUTAN cut out of it.
 * Scrolling moves through the letters until the photograph fills the view.
 */
export function Hero({ wide, tall, facts }: Props) {
  const t = useT();
  const root = useRef<HTMLElement>(null);
  const { props: phone } = getImageProps({ alt: tall.alt, quality: 75, sizes: "(min-aspect-ratio: 4/5) 100vw, 80vh", src: tall.src, width: tall.width, height: tall.height });
  const { props: img } = getImageProps({ alt: wide.alt, quality: 75, sizes: "(max-aspect-ratio: 3/2) 150vh, 100vw", src: wide.src, width: wide.width, height: wide.height, loading: "eager", fetchPriority: "high" });

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-photo img", { scale: 1.16, duration: 2.4, ease: "power3.out" });
      gsap.from(".hero-copy > *", { y: 34, autoAlpha: 0, duration: 1.1, stagger: 0.09, delay: 0.25, ease: "power3.out" });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.4 } });
      tl.fromTo(".hero-copy", { y: 0, opacity: 1 }, { y: -90, opacity: 0, duration: 0.28, immediateRender: false }, 0)
        .to(".hero-facts", { opacity: 0, y: 24, duration: 0.2 }, 0.4)
        .to(".hero-paper", { scale: 5.2, duration: 1, ease: "power2.in" }, 0)
        .to(".hero-paper", { autoAlpha: 0, duration: 0.3 }, 0.62)
        .to(".hero-photo", { scale: 1.09, duration: 1 }, 0)
        .to(".hero-tint", { opacity: 0, duration: 0.4 }, 0.45)
        .to(".flags", { yPercent: -46, autoAlpha: 0, duration: 0.6 }, 0.1)
        .fromTo(".hero-after", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.84);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="hero" ref={root}>
      <div className="hero-stage">
        <picture className="hero-photo">
          <source media="(max-width: 760px), (max-aspect-ratio: 4/5)" srcSet={phone.srcSet} sizes={phone.sizes} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- props, alt included, come from getImageProps */}
          <img {...img} />
        </picture>
        <div className="hero-tint" />
        <svg className="hero-paper" aria-hidden="true" width="100%" height="100%">
          <defs>
            <radialGradient id="mist" className="mist" cx="0.8" cy="0.9" r="0.6">
              <stop offset="0.52" stopColor="#000" /><stop offset="0.78" stopColor="#777" /><stop offset="1" stopColor="#fff" />
            </radialGradient>
            <linearGradient id="mist-tall" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0.237" stopColor="#fff" /><stop offset="0.32" stopColor="#000" /><stop offset="0.45" stopColor="#000" /><stop offset="0.57" stopColor="#fff" />
            </linearGradient>
            <mask id="cut" maskUnits="userSpaceOnUse" x="-10%" y="-10%" width="120%" height="120%">
              <rect className="mist-rect" x="-10%" y="-10%" width="120%" height="120%" />
              <g className="word one"><text x="50%" y="0" textAnchor="middle">BHUTAN</text></g>
            </mask>
          </defs>
          <g mask="url(#cut)">
            <rect x="-10%" y="-10%" width="120%" height="120%" fill="var(--paper)" />
            <image href="/contours-ink.svg" x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" opacity="0.2" />
          </g>
        </svg>
        <Flags />
        <div className="hero-copy wrap">
          <h1><span className="vh">{t("Bhutan,")} </span>{t("Land of the Thunder Dragon")}</h1>
          <p>{t("Private journeys through cliffside monasteries, river valleys and high passes, planned day by day.")}</p>
          <div className="btn-row">
            <Link href="/journeys" className="btn">{t("See the journeys")} <ArrowRight /></Link>
            <Link href="/destinations" className="link">{t("Explore the map")}</Link>
          </div>
        </div>
        <dl className="hero-facts">
          {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
        <div className="hero-after">
          <p className="on-tall">{t("Taktsang Monastery has clung to this cliff above Paro since 1692. Start there, and the rest of the kingdom follows.")}</p>
          <p className="on-wide">{t("Punakha Dzong has stood where two rivers meet since 1637–38. Start there, and the rest of the kingdom follows.")}</p>
        </div>
      </div>
    </section>
  );
}
