"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "./icons";
import { useT } from "@/i18n/client";

type Choice = { id: string; label: string };
type Props = { journeys: { slug: string; title: string; daysLabel: string }[]; places: Choice[]; styles: Choice[]; email: string | null; initial?: string };
type State = { kind: "idle" | "sending" | "sent" } | { kind: "error"; text: string; brief?: string };

function Form({ journeys, places, styles, email, initial = "" }: Props) {
  const t = useT();
  const form = useRef<HTMLFormElement>(null), note = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const d = new FormData(form.current!);
    const body = { ...Object.fromEntries(d), places: d.getAll("places"), styles: d.getAll("styles"), language: t.lang } as Record<string, string | string[]>;
    const j = journeys.find((x) => x.slug === body.journey);
    const brief = [["Name", body.name], ["Email", body.email], ["Nationality", body.nationality], ["Journey", j?.title ?? "Not decided"], ["When", body.when], ["Days", body.days], ["Adults", body.adults], ["Children", body.children], ["Places", (body.places as string[]).join(", ")], ["Interests", (body.styles as string[]).join(", ")], ["Notes", body.notes], ["Language", t.lang]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) setState({ kind: "sent" });
      else if (res.status === 503) setState({ kind: "error", text: email ? t("Online enquiries are not switched on yet. Please copy your details and email them to {email}.", { email }) : t("Online enquiries are not switched on yet, so nothing was sent. You can copy your details to keep them."), brief });
      else setState({ kind: "error", text: t((await res.json().catch(() => null))?.error ?? "Your enquiry was not sent. Please try again."), brief });
    } catch { setState({ kind: "error", text: t("No connection, so your enquiry was not sent. Your answers are still here."), brief }); }
    requestAnimationFrame(() => note.current?.focus());
  };

  if (state.kind === "sent") return <div className="sent" ref={note} tabIndex={-1} role="status"><h2>{t("Enquiry sent")}</h2><p className="lead soft">{t("Thank you. A reply will come to the email address you gave.")}</p></div>;

  return (
    <form ref={form} className="form" onSubmit={submit}>
      <fieldset><legend>{t("The trip")}</legend>
        <label className="wide">{t("Journey")}<select name="journey" defaultValue={journeys.some((j) => j.slug === initial) ? initial : ""}><option value="">{t("Not decided yet")}</option>{journeys.map((j) => <option key={j.slug} value={j.slug}>{t.list([j.title, j.daysLabel])}</option>)}</select></label>
        <label>{t("When")}<input name="when" placeholder={t("October 2027, or flexible")} maxLength={80} /></label>
        <label>{t("How many days")}<input name="days" inputMode="numeric" placeholder="10" maxLength={20} /></label>
        <label className="half">{t("Adults")}<input name="adults" type="number" min={1} max={60} defaultValue={2} required /></label>
        <label className="half">{t("Children")}<input name="children" type="number" min={0} max={40} defaultValue={0} /></label>
      </fieldset>
      <fieldset><legend>{t("What draws you")}</legend>
        <div className="checks wide">{places.map((p) => <label key={p.id} className="check"><input type="checkbox" name="places" value={p.id} /><span>{p.label}</span></label>)}</div>
        <div className="checks wide">{styles.map((p) => <label key={p.id} className="check"><input type="checkbox" name="styles" value={p.id} /><span>{p.label}</span></label>)}</div>
        <label className="wide">{t("Anything else")}<textarea name="notes" rows={4} maxLength={3000} placeholder={t("Ages, fitness, food, hotels, a festival you hope to see")} /></label>
      </fieldset>
      <fieldset><legend>{t("You")}</legend>
        <label>{t("Name")}<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>{t("Email")}<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
        <label className="wide">{t("Nationality")} <span className="hint">{t("Entry documents and government fees depend on it")}</span><input name="nationality" autoComplete="country-name" maxLength={80} /></label>
        <label className="trap" aria-hidden="true">{t("Leave empty")}<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </fieldset>
      {state.kind === "error" && <div className="form-error" ref={note} tabIndex={-1} role="alert"><p>{state.text}</p>{state.brief && email && <a className="link" style={{ marginRight: "1.4rem" }} href={`mailto:${email}?subject=${encodeURIComponent(t("Plan your trip"))}&body=${encodeURIComponent(state.brief)}`}>{t("Send by email instead")}</a>}{state.brief && <button type="button" className="link" onClick={async () => { try { await navigator.clipboard.writeText(state.brief!); setCopied(true); } catch { setCopied(false); } }}>{copied ? t("Copied") : t("Copy my details")}</button>}</div>}
      <button className="btn" disabled={state.kind === "sending"}>{state.kind === "sending" ? t("Sending") : t("Send enquiry")} <ArrowRight /></button>
    </form>
  );
}

function FromUrl(props: Props) { return <Form {...props} initial={useSearchParams().get("journey") ?? ""} />; }
export function EnquiryForm({ fromUrl, ...props }: Props & { fromUrl?: boolean }) { return fromUrl ? <FromUrl {...props} /> : <Form {...props} />; }
