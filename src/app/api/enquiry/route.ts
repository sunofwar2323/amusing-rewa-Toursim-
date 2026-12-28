import { NextResponse, type NextRequest } from "next/server";
import { SITE } from "@/lib/site";

/**
 * Validates an enquiry, then emails it through Resend when RESEND_API_KEY is
 * set, or forwards it to ENQUIRY_WEBHOOK_URL (a CRM or automation). Without
 * either it answers 503 and the form tells the visitor that nothing was sent.
 * Mail goes to the official address in business-details.md unless ENQUIRY_TO is set.
 */
const LIMITS: Record<string, number> = { journey: 80, when: 80, days: 20, adults: 4, children: 4, notes: 3000, name: 120, email: 200, nationality: 80, language: 5 };
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 6;
}

const LABELS: [string, string][] = [["name", "Name"], ["email", "Email"], ["nationality", "Nationality"], ["journey", "Journey"], ["when", "When"], ["days", "Days"], ["adults", "Adults"], ["children", "Children"], ["places", "Places"], ["styles", "Interests"], ["notes", "Notes"], ["language", "Language"]];

function deliver(clean: Record<string, unknown>, key: string | undefined, to: string | null, hook: string | undefined) {
  const post = (url: string, body: unknown, headers = {}) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(10_000) });
  if (!key || !to) return post(hook!, { ...clean, receivedAt: new Date().toISOString() });
  const text = LABELS.map(([k, label]) => [label, Array.isArray(clean[k]) ? clean[k].join(", ") : clean[k]]).filter(([, v]) => v).map(([label, v]) => `${label}: ${v}`).join("\n");
  return post("https://api.resend.com/emails", {
    from: process.env.ENQUIRY_FROM || `${SITE.name} website <onboarding@resend.dev>`,
    to: [to], reply_to: clean.email, subject: `Trip enquiry from ${String(clean.name).replace(/\s+/g, " ")}`,
    text: `${text}\n\nReply to this email to answer the traveller.`,
  }, { Authorization: `Bearer ${key}` });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return NextResponse.json({ error: "The form could not be read. Please try again." }, { status: 400 });
  if (body.website) return NextResponse.json({ ok: true });

  const clean: Record<string, unknown> = {};
  for (const [k, max] of Object.entries(LIMITS)) if (typeof body[k] === "string") clean[k] = (body[k] as string).trim().slice(0, max);
  for (const k of ["places", "styles"]) if (Array.isArray(body[k])) clean[k] = (body[k] as unknown[]).filter((x) => typeof x === "string").slice(0, 30).map((x) => (x as string).slice(0, 60));
  if (!clean.name) return NextResponse.json({ error: "Please add your name." }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(clean.email ?? ""))) return NextResponse.json({ error: "Please check the email address." }, { status: 422 });

  const hook = process.env.ENQUIRY_WEBHOOK_URL, key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO || SITE.contact.email;
  if (!hook && !(key && to)) return NextResponse.json({ error: "Enquiries are not switched on." }, { status: 503 });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return NextResponse.json({ error: "Too many enquiries from this connection. Please wait ten minutes." }, { status: 429 });

  try {
    const res = await deliver(clean, key, to, hook);
    if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 300)}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Enquiry not delivered:", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Your enquiry was not sent. Please try again in a few minutes." }, { status: 502 });
  }
}
