import { readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const PROJECT = resolve(SITE, "..");
export const GENERATED = join(SITE, "src/content/generated");

/**
 * Finds a sibling source folder by name, ignoring case, stray spaces and a
 * plural "s" ("Details ", "Image", "Images"). Returns null when it is absent,
 * for example on a hosting provider that only receives the Website folder.
 */
export function sourceDir(name) {
  const norm = (s) => s.trim().toLowerCase().replace(/s$/, "");
  if (!existsSync(PROJECT)) return null;
  const hit = readdirSync(PROJECT, { withFileTypes: true }).find(
    (d) => d.isDirectory() && norm(d.name) === norm(name),
  );
  return hit ? join(PROJECT, hit.name) : null;
}
