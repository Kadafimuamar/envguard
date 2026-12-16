#!/usr/bin/env node
import { resolve } from "node:path";
import { check } from "./check.js";

const HELP = `envguard - catch missing, unused, and leaked env vars

Usage: envguard [dir] [options]

Options:
  --example <file>   Example env file (default: .env.example)
  --json             Output results as JSON
  --no-unused        Do not fail on unused variables
  -h, --help         Show help
`;

const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help")) {
  console.log(HELP);
  process.exit(0);
}

const flagValue = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const example = flagValue("--example") ?? ".env.example";
const positional = args.filter((a, i) => !a.startsWith("-") && args[i - 1] !== "--example");
const dir = resolve(positional[0] ?? ".");
const failOnUnused = !args.includes("--no-unused");

const result = check(dir, example);

if (args.includes("--json")) {
  console.log(JSON.stringify(result, null, 2));
} else {
  if (!result.exampleFound) console.log(`! ${example} not found: every variable will be reported missing`);
  for (const v of result.missing) console.log(`✖ missing in ${example}: ${v}`);
  for (const v of result.unused) console.log(`${failOnUnused ? "✖" : "!"} unused: ${v}`);
  for (const s of result.secrets) console.log(`✖ possible secret (${s.rule}) at ${s.file}:${s.line}`);
  if (!result.missing.length && !result.unused.length && !result.secrets.length) console.log("✔ envguard: all good");
}

const failed = result.missing.length > 0 || result.secrets.length > 0 || (failOnUnused && result.unused.length > 0);
process.exit(failed ? 1 : 0);
