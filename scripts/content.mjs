/**
 * Reads the Markdown in ../Details and writes typed JSON to
 * src/content/generated. The source files are only ever read.
 * Run automatically before `dev` and `build`; `npm run content` runs it alone.
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { GENERATED, SITE, sourceDir } from "./lib/paths.mjs";
import { bullets, child, fields, paragraphs, plain, publicText, slugify, table, tree } from "./lib/markdown.mjs";

mkdirSync(GENERATED, { recursive: true });
const details = sourceDir("Details");
const local = join(SITE, "content");
const save = (name, data) => writeFileSync(join(GENERATED, name + ".json"), JSON.stringify(data, null, 1) + "\n");

const files = {};
for (const dir of [local, details]) {
  if (!dir || !existsSync(dir)) continue;
  for (const f of readdirSync(dir)) if (/\.md$/i.test(f) && !/^readme/i.test(f)) files[slugify(f.replace(/\.md$/i, ""))] = readFileSync(join(dir, f), "utf8");
}
const has = (k) => k in files;
const log = [];

/* ---------- places that itineraries can mention ---------- */
const PLACES = [
  ["paro", /\bParo\b/], ["thimphu", /\bThimphu\b/], ["punakha", /\bPunakha\b/], ["phobjikha", /\b(Phobjikha|Gangtey)\b/],
  ["trongsa", /\bTrongsa\b/], ["bumthang", /\b(Bumthang|Jakar|Chumey|Ura or Tang)\b/], ["mongar", /\bMongar\b/], ["lhuentse", /\bLhuentse\b/],
  ["trashigang", /\bTrashigang\b/], ["trashiyangtse", /\b(Trashiyangtse|Bumdeling)\b/], ["samdrup-jongkhar", /\bSamdrup Jongkhar\b/],
  ["merak-and-sakteng", /\bMerak\b/], ["haa", /\bHaa\b/], ["gasa", /\bGasa\b/],
];
const findPlaces = (s) => PLACES.map(([id, re]) => [id, s.search(re)]).filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1]).map(([id]) => id);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- journeys ---------- */
const tidy = (s) => cap(s.trim())
  .replace(/\bArrive Paro(?:,| and) transfer (?:to )?Thimphu/, "Arrive in Paro and drive to Thimphu").replace(/\bArrive Paro\b/, "Arrive in Paro").replace(/^Arrival Paro\b/, "Arrival in Paro")
  .replace(/^Transfer (?:to )?(Thimphu|Punakha)\b/, "Drive to $1").replace(/\btransfer Thimphu\b/, "drive to Thimphu").replace(/^Return Paro\b/, "Return to Paro").replace(/^Transfer (via|over|toward) /, "Drive $1 ")
  .replace(/^(\w+) transfer\b(?! and)/, (m, p) => (/^[A-Z]/.test(p) && !/Return|Departure|Airport/.test(p) ? `Drive to ${p}` : m)).replace(/^(Phobjikha) drive$/, "Drive to $1").replace(/\s+([.,;])/g, "$1");

function parseDays(body) {
  const days = [];
  const add = (from, to, head, text) => {
    text = plain(text).replace(/\s*Meals:.*$/i, "").replace(/\s*Meals and accommodation.*$/i, "");
    const night = /\bovernight (?:in |at )?((?!stop|en |may|retreat|valley|as )[A-Z][A-Za-z]+(?: Jongkhar)?(?:\/[A-Z][a-z]+)?)/i.exec(text);
    // remove the overnight note, but keep "overnight stop" when it is part of the plan
    text = text.replace(/,? or overnight Punakha and add a day/, "").replace(/(^|[.;,]\s*)overnight(?! stop)[^.;]*(?=[.;]|$)[.;]?/gi, (m, lead) => (lead.trim() === "." ? ". " : lead.trim() ? "." : "")).replace(/\.\s*\./g, ".").trim();
    let t = publicText(text), title = plain(head || "");
    if (!title) {
      const m = /^((?:[^;:.(]|\([^)]*\)|\.(?=\d))*)[;:.]?\s*(.*)$/s.exec(t);
      title = m[1]; t = m[2];
      if (title.length > 58 && title.includes(",")) { const i = title.indexOf(","); t = cap(title.slice(i + 1).trim()) + (t ? ". " + cap(t) : "."); title = title.slice(0, i); }
    }
    const paren = /^(.*?)\s*\(([^)]*)\)$/.exec(title);
    if (paren) { title = paren[1]; t = cap(paren[2]) + ". " + cap(t); }
    t = cap(t.replace(/^[;,.\s]+/, "").trim()); if (t && !/[.!?]$/.test(t)) t += ".";
    let place = findPlaces(night?.[1] ?? "")[0] ?? (/^Depart|^Exit|^Tiger/.test(title) ? null : findPlaces(title).at(-1) ?? findPlaces(t).at(-1)) ?? null;
    if (!place && /Tiger|Taktsang|Bumdra/.test(title)) place = "paro";
    if (!place && !/^(Exit|Departure\/)/.test(title)) place = /^Depart/.test(title) && days.length ? days.at(-1).place : days.at(-1)?.place ?? null;
    const nightName = night ? { jakar: "Bumthang" }[night[1].split("/")[0].toLowerCase()] ?? night[1].replace("/", " or ") : null;
    days.push({ from: +from, to: +(to || from), title: tidy(title.replace(/[.;]$/, "")), text: t, overnight: nightName, place });
  };
  for (const raw of body.split("\n")) {
    let line = raw.trim();
    if (!/\bDays? \d/.test(line)) continue;
    // "- **Day 3 – Title:** text" on its own line
    const strong = /^- \*\*Days? (\d+)(?:[–-](\d+))?(?:\s*[–-]\s*([^*]+?))?:\*\*\s*(.*)$/.exec(line);
    if (strong && !/\*\*Day \d+:\*\*/.test(strong[4])) { add(strong[1], strong[2], strong[3], strong[4].replace(/\*\*Price:.*$/, "")); continue; }
    // several days on one line
    line = plain(line.replace(/\*\*Price:.*$/, "")).replace(/^- (?:Day-by-day|Suggested itinerary|Itinerary structure|Day plan):\s*/i, "").replace(/^- /, "");
    const parts = line.split(/(?=\bDays? \d+(?:[–-]\d+)?\b)/).filter((p) => /^Days? \d/.test(p));
    for (const p of parts) { const m = /^Days? (\d+)(?:[–-](\d+))?:?\s*(.*)$/s.exec(p); if (m) add(m[1], m[2], "", m[3].replace(/[;.\s]+$/, ".")); }
  }
  return days;
}

if (has("tours-and-itineraries")) {
  const root = tree(files["tours-and-itineraries"]).children[0];
  const tours = child(root, /package catalogue/i).children.map((n) => {
    const [, num, name] = /^(\d+)\.\s+(.*)$/.exec(n.title);
    const f = fields(n.body);
    const body = n.body;
    const inline = (k) => { const m = new RegExp(`\\*\\*${k}:?\\*\\*:?\\s*([^\\n]*?)(?=\\s*;?\\s*\\*\\*|\\n|$)`, "i").exec(body); return m ? plain(m[1]).replace(/[;.]\s*$/, "") : ""; };
    const route = inline("route").replace(/\s*\(.*$/, "").replace(/;.*$/, "");
    const days = parseDays(body);
    const routePlaces = findPlaces(inline("route") + " " + (f["suggested route"] ?? "") + " " + (f["suggested sequence"] ?? ""));
    return {
      number: +num, name, category: inline("category"), durationText: inline("duration"), route,
      overview: publicText(f.overview ?? ""),
      highlights: f.highlights ? publicText(f.highlights).replace(/\.$/, "").split(/,\s*|\s+and\s+(?=[a-z]+ (?:crafts|meal))/).map((s) => cap(s.trim())).filter(Boolean) : [],
      difficulty: publicText((inline("difficulty") || inline("Difficulty / altitude") || (/;\s*(moderate[^.;]*|easy[^.;]*)\.\s*$/im.exec(body.split("\n")[1] ?? "")?.[1] ?? "")) + ".").replace(/^\.$/, ""),
      season: publicText((inline("best season") || inline("Season / group")) + ".").replace(/^\.$/, "").replace(/\s*Proposed \d.*$/, ""),
      requirements: publicText(f.requirements ?? ""),
      places: routePlaces.length ? routePlaces : [...new Set(days.map((d) => d.place).filter(Boolean))],
      days,
    };
  });
  const list = (n) => bullets(child(child(root, /inclusion and exclusion/i), n).body).map(plain);
  const experiences = table(child(root, /experiences catalogue/i).body).map((r) => {
    const [desc, ...loc] = r["description & location"].split(";");
    return { slug: slugify(r.experience), name: r.experience, description: publicText(r["description & location"]) || desc + loc.join(";"), duration: r["typical duration"], difficulty: r.difficulty, note: "" };
  });
  files.__tours = tours;
  save("experiences", experiences);
  save("inclusions", { inclusions: list(/potential inclusions/i), exclusions: list(/potential exclusions/i) });
  save("booking-faqs", [...child(root, /booking FAQs/i).body.matchAll(/\*\*(.+?)\*\*\s+(.+)/g)].map((m) => ({ q: plain(m[1]), a: plain(m[2]) })));
  log.push(`${tours.length} journeys, ${experiences.length} experiences`);
}

/* ---------- destinations: the detailed guide wins, the directory fills in ---------- */
const destinations = new Map();
if (has("destinations-and-attractions")) {
  const root = tree(files["destinations-and-attractions"]).children[0];
  const ALIAS = { "paro-valley": "paro", "punakha-valley": "punakha", "wangdue-phodrang-and-phobjikha-gangtey": "phobjikha", "haa-valley": "haa", "gelephu-and-sarpang": "gelephu" };
  for (const region of root.children.filter((c) => /^\d+\. (Western|Central|Eastern|Southern) Bhutan$/.test(c.title))) {
    const regionName = region.title.replace(/^\d+\. /, "");
    for (const d of region.children) {
      const raw = slugify(d.title), slug = ALIAS[raw] ?? raw, f = fields(d.body);
      const intro = publicText((/\*\*Introduction:\*\*\s*(.+)/.exec(d.body)?.[1]) ?? f.character ?? "");
      const elev = /([\d,]{4,6})(?:[–-]([\d,]{4,6}))?\s*m/.exec(f["approximate elevation"] ?? "");
      const n = (s) => +s.replace(",", "");
      destinations.set(slug, {
        slug, name: { phobjikha: "Phobjikha", gelephu: "Gelephu" }[slug] ?? d.title.replace(/ Valley$/, "").replace(" and ", " & "), region: regionName, summary: intro,
        elevation: elev ? Math.round((n(elev[1]) + (elev[2] ? n(elev[2]) : n(elev[1]))) / 2) : null,
        stay: publicText(f["recommended duration"] ?? f["recommended stay"] ?? ""),
        gettingThere: publicText(f["getting there"] ?? f.access ?? ""),
        note: publicText(f["travel note"] ?? f["visitor note"] ?? f["visitor notes"] ?? f["access note"] ?? ""),
        highlights: publicText(f.highlights ?? f["why visit"] ?? "").replace(/\.$/, "").split(/,\s*|\s+and\s+(?=[A-Z])/).map((s) => cap(s.replace(/^and /, "").trim())).filter(Boolean),
        history: [], today: [], places: d.children.map((p) => { const pf = fields(p.body); return { name: p.title, text: publicText([pf.type && pf.type.replace(/\.?$/, "."), pf.significance, pf.experience ?? pf["visitor experience"] ?? ""].filter(Boolean).join(" ")) }; }),
        experiences: publicText(f.experiences ?? f.activities ?? "").replace(/\.$/, "").split(/,\s*|;\s*/).filter(Boolean).map((s) => ({ name: cap(s.trim()), text: "" })),
        seasonNote: publicText(f["best time"] ?? f["best season"] ?? ""), detailed: false,
      });
    }
  }
  const treks = table(child(root, /trekking and hiking/i).body).map((r) => ({
    slug: slugify(r.trek), name: r.trek, duration: r["typical duration"], difficulty: r.difficulty,
    highPoint: +(/([\d,]{5})m/.exec(r["high point (indicative)"])?.[1] ?? "0").replace(",", "") || null,
    highPointText: r["high point (indicative)"].split(";")[0], notes: publicText(r.notes.replace(/;.*(verify|varies).*$/i, "")) }));
  save("treks", { treks, checklist: bullets(child(child(root, /trekking and hiking/i), /checklist/i).body).map(plain) });
  save("wildlife", { areas: table(child(root, /national parks/i).body).map((r) => ({ name: r["area / habitat"], region: r["districts / region"], text: r["notable wildlife or experience"] })), rules: bullets(child(child(root, /national parks/i), /responsible/i).body).map(plain).slice(0, 3) });
}
if (has("destination")) {
  const root = tree(files.destination).children[0];
  const sub = (n, re) => (child(n, re)?.children ?? []).map((c) => ({ name: c.title, text: paragraphs(c.body.replace(/\*\*Visitor note:\*\*/g, "")).join(" ") }));
  for (const d of root.children.filter((c) => /\*\*Region:\*\*/.test(c.body))) {
    const slug = slugify(d.title), base = destinations.get(slug) ?? {};
    const season = /seasonal note:\*\*\s*(.+)/.exec(child(d, /best time/i)?.children.map((c) => c.body).join("\n") ?? "")?.[1];
    destinations.set(slug, { ...base, slug, name: d.title, region: /\*\*Region:\*\*\s*(.+)/.exec(d.body)[1].trim(), summary: paragraphs(d.body).filter((p) => !p.startsWith("Region:"))[0],
      highlights: bullets(child(d, /highlights/i).body).map(plain), history: paragraphs(child(d, /history/i).body), today: paragraphs(child(d, / today$/i).body),
      places: sub(d, /places to visit/i), experiences: sub(d, /^experiences/i), seasonNote: season ? plain(season) : base.seasonNote ?? "", detailed: true });
  }
  save("seasons", child(root, /seasonal guide/i).children.map((c) => { const m = /^(\w+) \((.+)\)$/.exec(c.title); return { name: m[1], months: m[2], text: paragraphs(c.body)[0] }; }));
}
if (destinations.size) { save("destinations", [...destinations.values()]); log.push(`${destinations.size} destinations`); }

/* ---------- journeys, with the landmarks each day names ---------- */
if (files.__tours) {
  const marks = [];
  for (const d of destinations.values()) for (const p of d.places) {
    const names = p.name.replace(/\s*\(.*\)/, "").split(/,/)[0];
    if (p.text && !/town|villages|Weekend|rivers|valley floor/i.test(names)) marks.push({ name: names, text: p.text, destination: d.slug });
  }
  const ALIASES = { "Taktsang Monastery": /Tiger.s Nest|Taktsang/, "National Memorial Chorten": /Memorial Chorten/, "Gangtey Goenpa": /Gangtey Monastery/, "Punakha suspension bridge": /suspension bridge/, "Dochula pass": /Dochula/, "Black-necked cranes": /[Cc]rane/, "Khamsum Yulley Namgyal Chorten": /Khamsum/ };
  for (const t of files.__tours) {
    const seen = new Set();
    for (const d of t.days) {
      const s = d.title + " " + d.text;
      d.stops = marks.filter((m) => (ALIASES[m.name] ? ALIASES[m.name].test(s) : s.includes(m.name)) && !(m.name.startsWith("Ta Dzong") && d.place !== m.destination) && !seen.has(m.name)).slice(0, 4);
      d.stops.forEach((m) => seen.add(m.name));
    }
  }
  save("journeys", files.__tours);
}

/* ---------- the guide to Bhutan ---------- */
if (has("bhutan-travel-guide")) {
  const root = tree(files["bhutan-travel-guide"]).children[0], sec = (re) => child(root, re);
  const groups = (n) => n.children.map((c) => ({ title: c.title, text: paragraphs(c.body).join(" ") || bullets(c.body).map(plain).join(" "), items: bullets(c.body).map(plain) }));
  save("guide", {
    checked: /Last research check:\*\*\s*([^.]+)/.exec(files["bhutan-travel-guide"])[1],
    welcome: paragraphs(sec(/welcome/i).body),
    glance: table(sec(/at a glance/i).body).map((r) => ({ label: r.topic, value: r.overview })),
    people: paragraphs(sec(/^4\. People/).body),
    timeline: table(sec(/^5\. History/).body).map((r) => ({ when: r["period / date"], what: r.event, why: r["why it matters"] })),
    gnh: { intro: paragraphs(sec(/^6\. Gross/).body), pillars: bullets(child(sec(/^6\. Gross/), /pillars/).body).map((b) => { const m = /^\*\*(.+?)\*\*\s*[–-]\s*(.+)$/.exec(b); return { name: m[1], text: cap(m[2]) }; }) },
    environment: paragraphs(sec(/^7\. Environment/).body), culture: groups(sec(/^8\. Culture/)), etiquette: bullets(sec(/^9\. Religion/).body).map(plain),
    food: table(sec(/^10\. /).body).map((r) => ({ name: r["dish / drink"], text: r.description, with: r["common ingredients / context"] })),
    festivals: table(sec(/^11\. /).body).map((r) => ({ name: r.festival, place: r.location, when: r["usual season / 2027 reference"], text: r.significance })),
    festivalEtiquette: bullets(child(sec(/^11\. /), /etiquette/i).body).map(plain),
    seasons: table(sec(/^12\. /).body).map((r) => ({ name: r.season, conditions: r["general conditions"], good: r["good for"], consider: r.considerations })),
    money: bullets(sec(/^14\. /).body).map(plain), connectivity: bullets(sec(/^15\. /).body).map(plain), around: groups(sec(/^16\. /)),
    health: bullets(sec(/^18\. /).body).map(plain), packing: groups(sec(/^19\. /)), responsible: groups(sec(/^20\. /)),
    faqs: [...sec(/^21\. /).body.matchAll(/\*\*\d+\.\s+(.+?)\*\*\s+(.+)/g)].map((m) => ({ q: plain(m[1]), a: publicText(m[2]) || plain(m[2]) })),
  });
}
if (has("travel-info")) {
  const root = tree(files["travel-info"]).children[0];
  save("visa", {
    checked: /Last verified on the website:\*\*\s*(.+)/.exec(files["travel-info"])[1].trim(),
    glance: table(child(root, /at a glance/i).body).map((r) => ({ who: r["traveller category"], document: r["entry document"], route: r["application / arrival route"], sdf: r["sdf summary"] })),
    steps: bullets(child(child(root, /visa application/i), /checklist/i).body).map((b) => { const m = /^\*\*(.+?)\.?\*\*\s*(.+)$/.exec(b); return { title: m[1], text: plain(m[2]) }; }),
    fees: table(child(root, /permit and travel fees/i).body).map((r) => ({ charge: r.charge, amount: r.amount, when: r["who pays / when"] })),
    before: bullets(child(child(root, /documents and checklists/i), /before leaving/i).body).map(plain),
    faqs: child(root, /frequently asked/i).children.map((c) => ({ q: c.title, a: paragraphs(c.body).join(" ") })),
    links: table(child(root, /official resources/i).body).filter((r) => /^https?:/.test(r["url / contact"])).map((r) => ({ name: r.resource, text: r.purpose, url: r["url / contact"] })),
    emergency: "110 fire, 112 ambulance, 113 police",
  });
}

/* ---------- company files: published as soon as they are added ---------- */
const COMPANY = { profile: ["company-profile", "company", "about", "about-us"], story: ["brand-story", "our-story", "story"], journey: ["client-journey", "customer-journey"], business: ["business-details", "contact", "contact-details", "business"], policies: ["policies", "booking-policies", "terms"] };
const company = {};
for (const [key, names] of Object.entries(COMPANY)) {
  const hit = names.find(has);
  if (!hit) { company[key] = null; continue; }
  const root = tree(files[hit].replace(/^---[\s\S]*?\n---\n/, "")), top = root.children.length === 1 && root.children[0].depth === 1 ? root.children[0] : root;
  company[key] = { title: top.title || null, intro: paragraphs(top.body), fields: fields(top.body), sections: top.children.map((c) => ({ title: c.title.replace(/^\d+[.)]\s*/, ""), paragraphs: paragraphs(c.body), items: bullets(c.body).map(plain), fields: fields(c.body) })) };
}
if (details || !existsSync(join(GENERATED, "company.json"))) save("company", company);
const known = ["tours-and-itineraries", "destinations-and-attractions", "destination", "bhutan-travel-guide", "travel-info", ...Object.values(COMPANY).flat()];
const extra = Object.keys(files).filter((f) => f !== "__tours" && !known.includes(f));
if (extra.length) log.push(`not mapped to a page yet: ${extra.join(", ")}`);
console.log(details ? `content: ${log.join("; ")}; company files: ${Object.entries(company).filter(([, v]) => v).map(([k]) => k).join(", ") || "none yet"}` : "content: Details folder not found, using the committed copy");
