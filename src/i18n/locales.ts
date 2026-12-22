/** Languages offered by the site. English is the source and has no prefix in the address. */
export const LOCALES = [
  { code: "en", name: "English", short: "EN", html: "en", og: "en_GB" },
  { code: "zh", name: "简体中文", short: "中文", html: "zh-Hans", og: "zh_CN" },
  { code: "ja", name: "日本語", short: "日本語", html: "ja", og: "ja_JP" },
] as const;

export type Lang = (typeof LOCALES)[number]["code"];
export type Dict = Record<string, string>;
export const isLang = (x: string): x is Lang => LOCALES.some((l) => l.code === x);
export const localeOf = (lang: Lang) => LOCALES.find((l) => l.code === lang)!;

/** "/zh/journeys" and "/en/journeys" both become "/journeys". */
export const barePath = (path: string) => { const [, first, ...rest] = path.split("/"); return isLang(first ?? "") ? `/${rest.join("/")}` : path; };
export const localPath = (lang: Lang, path: string) => (lang === "en" || !path.startsWith("/") ? path : `/${lang}${path === "/" ? "" : path}`);

type Params = Record<string, string | number>;
export type Translate = ((english: string, params?: Params) => string) & {
  lang: Lang;
  /** Translate and close with a full stop. */
  s: (english: string) => string;
  /** Translate for use inside a sentence: English loses its capital. */
  lc: (english: string) => string;
  /** Join translated names. */
  list: (items: string[]) => string;
};

/** The English text is the key; anything without a translation stays in English. */
export function translator(lang: Lang, dict: Dict, missing?: (key: string) => void): Translate {
  const t = ((en: string, params?: Params) => {
    let out = en;
    if (lang !== "en" && en) { if (dict[en] !== undefined) out = dict[en]; else if (/[A-Za-z]{2}/.test(en) && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(en)) missing?.(en); }
    return params ? out.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? "")) : out;
  }) as Translate;
  t.lang = lang;
  t.s = (en) => { const out = t(en); return /[.!?。！？]$/.test(out) || !out ? out : out + (lang === "en" ? "." : "。"); };
  t.lc = (en) => (lang === "en" ? en.charAt(0).toLowerCase() + en.slice(1) : t(en));
  t.list = (items) => items.map((i) => t(i)).join(lang === "en" ? ", " : "、");
  return t;
}
