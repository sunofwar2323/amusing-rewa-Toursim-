"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { translator, type Dict, type Lang, type Translate } from "./locales";

const Ctx = createContext<Translate>(translator("en", {}));

export function I18nProvider({ lang, dict, children }: { lang: Lang; dict: Dict; children: ReactNode }) {
  return <Ctx value={useMemo(() => translator(lang, dict), [lang, dict])}>{children}</Ctx>;
}
export const useT = () => useContext(Ctx);
