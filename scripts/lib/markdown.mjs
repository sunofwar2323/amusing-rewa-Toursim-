export const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "")
    .replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const plain = (s = "") =>
  s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|__|`/g, "").replace(/(^|\s)\*(\S[^*]*)\*/g, "$1$2").trim();

/** Splits markdown into a tree of headings: { depth, title, body, children }. */
export function tree(md) {
  const root = { depth: 0, title: "", body: "", children: [] };
  const stack = [root];
  for (const line of md.replace(/\r/g, "").split("\n")) {
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (!h) { stack.at(-1).body += line + "\n"; continue; }
    const node = { depth: h[1].length, title: plain(h[2]), body: "", children: [] };
    while (stack.at(-1).depth >= node.depth) stack.pop();
    stack.at(-1).children.push(node);
    stack.push(node);
  }
  return root;
}

export const child = (node, re) => node?.children.find((c) => re.test(c.title));

export const paragraphs = (body) =>
  body.split(/\n\s*\n/).map((p) => p.trim())
    .filter((p) => p && !/^[-|>*#\d]/.test(p) && !/^---$/.test(p)).map((p) => plain(p.replace(/\s*\n\s*/g, " ")));

export const bullets = (body) =>
  body.split("\n").filter((l) => /^\s*(-|\d+\.)\s+/.test(l))
    .map((l) => l.replace(/^\s*(-|\d+\.)\s+(\[ \]\s*)?/, "").trim());

/** "- **Key:** value" bullets as { key: value }. */
export function fields(body) {
  const out = {};
  for (const b of bullets(body)) {
    const m = /^\*\*([^*]+?):?\*\*:?\s*(.*)$/.exec(b);
    if (m) out[m[1].replace(/:$/, "").trim().toLowerCase()] = plain(m[2]);
  }
  return out;
}

export function table(body) {
  const rows = body.split("\n").filter((l) => l.trim().startsWith("|"))
    .map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => plain(c)));
  if (rows.length < 3) return [];
  const [head, , ...rest] = rows;
  return rest.map((r) => Object.fromEntries(head.map((h, i) => [h.toLowerCase(), r[i] ?? ""])));
}

export const sentences = (s) => s.split(/(?<=[.!?])\s+(?=[A-Z“"'’(])/).map((x) => x.trim()).filter(Boolean);

/**
 * The research files mix visitor copy with instructions to whoever is building
 * the site ("do not advertise...", "verify with the operator"). Sentences that
 * match are never published.
 */
const INTERNAL = /\b(do not (advertis|sell|promis|publish|infer|present|hard|imply|confuse)|don't sell|sell a|sellable|publish|published|price|quot(e|ed|ation)|supplier|verif(y|ied|ication)|operator'?s? (current|confirmed|to provide|capability)|must be taken|standard framework|itemis|website|unless contracted|product\b|confirm (whether|exact)|develop visitor|tourism status|market as|should be marketed)/i;

export const publicText = (s) => sentences(plain(s)).filter((x) => !INTERNAL.test(x)).join(" ").trim();
export const isInternal = (s) => INTERNAL.test(s);
