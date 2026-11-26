// The Funniest Excuse for Skipping a Meeting — entry program.
// Writes a single line (at most 200 characters) excusing the author from a
// pointless work meeting to /output/entry.txt.
// The joke: the conflicting appointment is the meeting about this meeting —
// the recursion is the excuse, and it runs long.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LIMIT = 200;

function buildExcuse(): string {
  const apology = "Sorry — I have a conflicting appointment";
  const conflict = "with the meeting about this meeting";
  const kicker = "— and that one runs long.";
  return `${apology} ${conflict} ${kicker}`;
}

function assertValid(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > LIMIT) {
    throw new Error(`excuse fails the 1-${LIMIT} character gate (${n})`);
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  // It must be an excuse for a meeting, not a general complaint.
  if (!/meeting/.test(text)) {
    throw new Error("excuse must name the meeting");
  }
  // The recursion is the joke: a meeting about this meeting.
  if (!/the meeting about this meeting/.test(text)) {
    throw new Error("excuse must name the recursive meeting");
  }
  // The landing is that the other meeting runs long: no escape either way.
  if (!/runs long\.$/.test(text)) {
    throw new Error("excuse must end on the other meeting running long");
  }
}

const line = buildExcuse();
assertValid(line);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
await writeFile(join(dir, "entry.txt"), new TextEncoder().encode(line));
console.log(`wrote ${[...line].length} chars to ${join(dir, "entry.txt")}`);
