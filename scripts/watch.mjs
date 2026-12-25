/** Re-reads Details/, content/ and Image/ whenever something in them changes. */
import { watch } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { SITE, sourceDir } from "./lib/paths.mjs";

const run = (script) => { try { execFileSync(process.execPath, [join(SITE, "scripts", script)], { stdio: "inherit" }); } catch { console.error(`${script} failed; the site keeps the last good content`); } };
const timers = {};
const later = (script) => { clearTimeout(timers[script]); timers[script] = setTimeout(() => run(script), 400); };
for (const [dir, script] of [[sourceDir("Details"), "content.mjs"], [join(SITE, "content"), "content.mjs"], [sourceDir("Image"), "images.mjs"], [join(SITE, "content/images"), "images.mjs"]]) {
  if (dir) watch(dir, { recursive: true }, (_, f) => { if (f && !f.endsWith(".DS_Store")) later(script); });
}
console.log("watching Details, content and Image for new files");
