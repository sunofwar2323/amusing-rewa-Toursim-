/**
 * npm run i18n          builds the site and lists English text that has no translation yet
 * npm run i18n -- keys  only refreshes the list of words the interactive components need
 * Results go to src/i18n/client-keys.json and src/i18n/missing.json.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SITE } from "./lib/paths.mjs";

const dir = join(SITE, "src/i18n"), read = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
const save = (f, data) => writeFileSync(join(dir, f), JSON.stringify(data, null, 1) + "\n");

const files = ["src/app", "src/components"].flatMap((d) => readdirSync(join(SITE, d), { recursive: true }).filter((f) => /\.tsx?$/.test(f)).map((f) => join(SITE, d, f)));
const keys = new Set();
for (const f of files) {
  const s = readFileSync(f, "utf8"), api = /route\.ts$/.test(f);
  if (!api && !s.startsWith('"use client"')) continue;
  const text = api ? /error: ("(?:[^"\\]|\\.)*")/g : /(?:\bt\(|\?\? |label: )("(?:[^"\\]|\\.)*")/g;
  for (const m of s.matchAll(text)) if (/[A-Za-z]/.test(m[1])) keys.add(JSON.parse(m[1]));
}
save("client-keys.json", [...keys].sort());
console.log(`${keys.size} strings used by interactive components`);
if (process.argv[2] === "keys") process.exit(0);

const log = join(tmpdir(), `i18n-${process.pid}.log`);
const run = spawnSync(process.execPath, [join(SITE, "node_modules/next/dist/bin/next"), "build"], { cwd: SITE, env: { ...process.env, I18N_LOG: log }, stdio: ["ignore", "ignore", "inherit"] });
if (run.status) process.exit(run.status);
const langs = readdirSync(dir).map((f) => /^([a-z]{2})\.json$/.exec(f)?.[1]).filter(Boolean), missing = Object.fromEntries(langs.map((l) => [l, new Set()]));
for (const line of existsSync(log) ? readFileSync(log, "utf8").split("\n").filter(Boolean) : []) { const [l, k] = JSON.parse(line); missing[l]?.add(k); }
for (const l of langs) { const dict = read(`${l}.json`); for (const k of keys) if (dict[k] === undefined) missing[l].add(k); console.log(`${l}: ${missing[l].size} untranslated`); }
save("missing.json", Object.fromEntries(langs.map((l) => [l, [...missing[l]]])));
rmSync(log, { force: true });
