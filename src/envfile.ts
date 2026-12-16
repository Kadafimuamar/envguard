import { existsSync, readFileSync } from "node:fs";

/** Parse a dotenv-style file into a list of variable names (values are not kept). */
export function parseEnvKeys(path: string): string[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.replace(/^export\s+/, ""))
    .map((l) => l.split("=")[0].trim())
    .filter((k) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(k));
}
