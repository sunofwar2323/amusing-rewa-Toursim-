"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useT } from "@/i18n/client";
import { localPath } from "@/i18n/locales";

/** next/link that keeps the visitor in the language they are reading. */
export default function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  return <NextLink href={localPath(useT().lang, href)} {...rest} />;
}
