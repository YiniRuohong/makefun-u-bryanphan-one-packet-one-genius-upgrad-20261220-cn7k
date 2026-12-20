import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import SENTENCE from "./sentence.ts";

export function validate(text: string): string {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  return text;
}

function assertEntry(text: string): void {
  const length = [...text].length;
  assert.ok(length >= 1 && length <= 199 && text === text.trimEnd(), `bad entry (${length} chars, trailing space: ${text !== text.trimEnd()})`);
}

function main(): void {
  const out = resolve(process.env.MAKEFUN_OUTPUT || "/output/entry.txt");
  mkdirSync(dirname(out), { recursive: true });
  const entry = validate(SENTENCE);
  assertEntry(entry);
  writeFileSync(out, `${entry}\n`, "utf8");
  console.log(`${[...entry].length} characters -> ${out}`);
}

main();
