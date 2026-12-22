/**
 * Browser checks against a running site. Start it first (npm run build && npm start), then: npm test
 * BASE_URL overrides the address; CHROMIUM_PATH points at an existing Chromium. Covers every sitemap route: status, console errors, sideways
 * overflow at three widths, one h1, image alt text, internal links, and axe (WCAG 2 A and AA).
 */
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const widths = [[320, 640], [390, 844], [820, 1180], [1440, 900]];
const problems = [], links = new Set(), browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const add = (route, what) => { problems.push(`${route}: ${what}`); };

for (const [width, height] of widths) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", hasTouch: width < 1000 });
  const page = await ctx.newPage();
  let route = "";
  page.on("console", (m) => { if (m.type() === "error") add(route, `console at ${width}: ${m.text().slice(0, 200)}`); });
  page.on("pageerror", (e) => add(route, `error at ${width}: ${e.message.slice(0, 200)}`));
  for (route of routes) {
    const res = await page.goto(base + route, { waitUntil: "load" });
    if (res.status() !== 200) add(route, `status ${res.status()}`);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 1) add(route, `overflows by ${over}px at ${width}`);
    if (width === 820 || width === 320) continue;
    const found = await page.evaluate(() => ({ h1: document.querySelectorAll("h1").length, noAlt: document.querySelectorAll("img:not([alt])").length, title: document.title, description: document.querySelector('meta[name="description"]')?.content ?? "", links: [...document.querySelectorAll("a[href]")].map((a) => a.href) }));
    if (found.h1 !== 1) add(route, `${found.h1} h1 elements`);
    if (found.noAlt) add(route, `${found.noAlt} images without alt`);
    const cjk = /^\/(zh|ja)\b/.test(route), [low, high] = cjk ? [12, 130] : [50, 170];
    if (found.description.length < low || found.description.length > high) add(route, `description is ${found.description.length} characters`);
    found.links.filter((l) => l.startsWith(base)).forEach((l) => links.add(l));
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300);
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    for (const v of axe.violations) add(route, `axe at ${width}: ${v.id} (${v.nodes.length}) ${v.nodes[0].target} ${v.nodes[0].any[0]?.message ?? ""}`);
  }
  await ctx.close();
}
await browser.close();

const pages = new Map();
for (const l of links) {
  const u = new URL(l), key = u.pathname + u.search;
  if (!pages.has(key)) { const r = await fetch(base + key); pages.set(key, r.ok ? await r.text() : null); if (!r.ok) problems.push(`broken link ${key}: ${r.status}`); }
  if (u.hash && pages.get(key) && !pages.get(key).includes(`id="${u.hash.slice(1)}"`)) problems.push(`missing anchor ${key}${u.hash}`);
}
console.log(`${routes.length} routes, ${links.size} internal links`);
console.log(problems.length ? [...new Set(problems)].join("\n") : "No problems found");
process.exit(problems.length ? 1 : 0);
