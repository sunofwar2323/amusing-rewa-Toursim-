import { NextResponse, type NextRequest } from "next/server";

/**
 * Validates an enquiry and forwards it to ENQUIRY_WEBHOOK_URL (an email
 * service, CRM or automation). Without that setting it answers 503 and the
 * form tells the visitor that nothing was sent.
 */
const LIMITS: Record<string, number> = { journey: 80, when: 80, days: 20, adults: 4, children: 4, notes: 3000, name: 120, email: 200, nationality: 80, language: 5 };
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 6;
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

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ error: "Enquiries are not switched on." }, { status: 503 });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return NextResponse.json({ error: "Too many enquiries from this connection. Please wait ten minutes." }, { status: 429 });

  try {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...clean, receivedAt: new Date().toISOString() }), signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Your enquiry was not sent. Please try again in a few minutes." }, { status: 502 });
  }
}
