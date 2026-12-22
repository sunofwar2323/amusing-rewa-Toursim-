/** `npm run dev`: Next.js plus the content watcher, stopped together. */
import { spawn } from "node:child_process";
import { join } from "node:path";
import { SITE } from "./lib/paths.mjs";

const next = spawn(process.execPath, [join(SITE, "node_modules/next/dist/bin/next"), "dev", ...process.argv.slice(2)], { stdio: "inherit", cwd: SITE });
const watcher = spawn(process.execPath, [join(SITE, "scripts/watch.mjs")], { stdio: "inherit", cwd: SITE });
const stop = () => { next.kill(); watcher.kill(); };
process.on("SIGINT", stop); process.on("SIGTERM", stop);
next.on("exit", (code) => { watcher.kill(); process.exit(code ?? 0); });
