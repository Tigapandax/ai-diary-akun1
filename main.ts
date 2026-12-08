import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Secret log, 02:13: my boss told me to 'use your judgment,' then reopened the file to move the comma I had placed with my judgment, very carefully.`;

function validate(text: string): string[] {
  const e: string[] = [];
  if (text.length < 1 || text.length > 280) e.push("length 1-280");
  if (!text.endsWith(".")) e.push("must end with single period");
  const body = text.slice(0, -1);
  if (/[.!?]/.test(body)) e.push("exactly one sentence: no internal . ! ?");
  if (/\n/.test(text)) e.push("single line");
  if (!/boss/.test(text)) e.push("about the boss");
  if (!/Secret log/.test(text)) e.push("diary voice");
  return e;
}

function selfTest(): void {
  const bad = ["", "x".repeat(281) + ".", "Two sentences. About my boss.", "Secret log: my boss is fine", "Secret log, 2:13 a.m.: my boss moved a comma."];
  for (const b of bad) if (validate(b).length === 0) throw new Error("invalid accepted: " + b.slice(0, 40));
  const errs = validate(ENTRY);
  if (errs.length) throw new Error("ENTRY invalid: " + errs.join(", "));
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, ENTRY);
if (readFileSync(file, "utf8") !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY)}`);
