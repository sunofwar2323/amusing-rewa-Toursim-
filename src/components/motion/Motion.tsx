"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide motion. Pages stay server-rendered and opt in with attributes:
 *   data-reveal            fade up when it enters the view ("clip" wipes a photo open)
 *   data-draw              a line that grows downward as its section is read
 *   data-parallax="12"     drifts by that percentage while it crosses the view
 */
export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (calm()) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const show = (el: Element) => el.classList.add("in");
    if (calm()) { document.querySelectorAll("[data-reveal]").forEach(show); return; }
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { show(e.target); seen.unobserve(e.target); }
    }, { rootMargin: "0px 0px -9% 0px" });
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const d = Number(el.dataset.parallax) || 10;
        const hero = el.closest(".photo-hero");
        gsap.fromTo(el, { yPercent: hero ? 0 : -d / 2 }, { yPercent: hero ? d : d / 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: hero ? "top top" : "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 72%", end: "bottom 60%", scrub: 0.5 } }));
    });
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => seen.observe(el));
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); seen.disconnect(); ctx.revert(); };
  }, [path]);

  return null;
}
