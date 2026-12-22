import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";
import { appendFileSync } from "node:fs";
import type { Media } from "@/lib/media";
import { isLang, translator, type Dict, type Translate } from "./locales";
import clientKeys from "./client-keys.json";
import zh from "./zh.json";
import ja from "./ja.json";

const DICTS: Record<string, Dict> = { en: {}, zh, ja };
const log = process.env.I18N_LOG;

/** Translator for the language of the current page. */
export async function getT() {
  const lang = await rootLang();
  if (!lang || !isLang(lang)) notFound();
  return translator(lang, DICTS[lang], log ? (key) => appendFileSync(log, JSON.stringify([lang, key]) + "\n") : undefined);
}

/** A photograph with its description in the language of the page. */
export const localMedia = (t: Translate, m: Media): Media => ({ ...m, alt: t(m.alt) });

/** The small part of the dictionary that interactive components need in the browser. */
export async function clientDict(): Promise<Dict> {
  const { lang } = await getT();
  return Object.fromEntries(clientKeys.filter((k) => DICTS[lang][k]).map((k) => [k, DICTS[lang][k]]));
}
