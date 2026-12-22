"use client";

import { useT } from "@/i18n/client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <section className="wrap" style={{ minHeight: "80svh", display: "grid", placeContent: "center start", gap: "1.2rem" }}>
      <h1>{t("This page did not load")}</h1>
      <p className="lead soft">{t("Something went wrong on our side. Trying again usually works.")}</p>
      <button type="button" className="btn" style={{ justifySelf: "start" }} onClick={reset}>{t("Try again")}</button>
    </section>
  );
}
