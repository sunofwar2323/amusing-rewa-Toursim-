import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { GALLERY, SLOTS, type ImageSlot, type SlotName } from "@/content/about-images";
import { getT } from "@/i18n/server";
import { media } from "./media";
import { SITE } from "./site";

/** A picture that may not have arrived yet: `src` is null until its file is in public/. */
export type Shot = { id: string; src: string | null; width: number; height: number; alt: string; blur?: string; position?: string; note?: { title: string; file: string } };

const ENDINGS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function find(src: string) {
  const base = src.replace(/\.\w+$/, "");
  return [src, ...ENDINGS.map((e) => base + e)].find((p) => existsSync(join(/* turbopackIgnore: true */ process.cwd(), "public", p))) ?? null;
}

async function resolve(s: ImageSlot): Promise<Shot> {
  const t = await getT(), src = find(s.src), [w, h] = s.ratio;
  if (!src && s.fallback) { const m = media(s.fallback); return { ...m, width: w * 400, height: h * 400, alt: t(m.alt), position: s.position }; }
  return { id: s.src, src, width: w * 400, height: h * 400, alt: t(s.alt), position: s.position, note: !src && SITE.showPending ? { title: t("Photo to come"), file: `${s.src.split("/").pop()} · ${w}:${h}` } : undefined };
}

export const slot = (name: SlotName) => resolve(SLOTS[name]);
export const gallerySlots = () => Promise.all(GALLERY.map(resolve));
