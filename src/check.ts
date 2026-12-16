import { existsSync } from "node:fs";
import { join } from "node:path";
import { scanDir, walk } from "./scan.js";
import { parseEnvKeys } from "./envfile.js";
import { scanFilesForSecrets, SecretFinding } from "./secrets.js";

export interface CheckResult {
  missing: string[]; // used in code, not documented in the example file
  unused: string[]; // documented in the example file, never used in code
  secrets: SecretFinding[];
  exampleFound: boolean;
}

export function check(dir: string, examplePath = ".env.example"): CheckResult {
  const exampleFull = join(dir, examplePath);
  const exampleFound = existsSync(exampleFull);
  const used = scanDir(dir);
  const documented = new Set(parseEnvKeys(exampleFull));
  const missing = [...used.keys()].filter((v) => !documented.has(v)).sort();
  const unused = [...documented].filter((v) => !used.has(v)).sort();
  const secrets = scanFilesForSecrets(walk(dir));
  return { missing, unused, secrets, exampleFound };
}
