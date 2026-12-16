import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { check } from "../src/check.js";

test("reports missing and unused vars", () => {
  const dir = mkdtempSync(join(tmpdir(), "envguard-"));
  writeFileSync(join(dir, "app.ts"), "console.log(process.env.A, process.env.B);");
  writeFileSync(join(dir, ".env.example"), "A=\nC=\n");
  const r = check(dir);
  assert.deepEqual(r.missing, ["B"]);
  assert.deepEqual(r.unused, ["C"]);
  assert.equal(r.secrets.length, 0);
});
