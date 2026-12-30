// A handover: a job half done, and the note that lets a memoryless AI finish it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = [
  "Job: Write the window card and price list for a bicycle repair stall opening Saturday, in words a passing rider can read at walking pace.",
  "",
  "Half done: \"Punctures fixed while you wait. Brakes that stop, gears that agree. Most repairs under 40 minutes, most under the price of the train fare you were about to buy instead.\"",
  "",
  "Note: Mara vetoed 'cheap' and 'fast': her last stall died racing the shop opposite, so sell calm. Free pump, never tools. '40 minutes' holds only before noon, when her brother helps; later say 'same day'. Name on card, no surname. Saturday opens 9, not 8: the gate is shut until 8:45 and she hates a queue she cannot serve.",
].join("\n");

function assertHandover(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 1000) {
    throw new Error("handover must be 1 to 1000 characters");
  }
  for (const label of ["Job:", "Half done:", "Note:"]) {
    if (!trimmed.includes(label)) throw new Error(`missing ${label}`);
  }
  // Each part inside the game's own limits, and the note must carry what
  // the half cannot show: the veto, the trap, and the true opening hour.
  const part = (from: string, to?: string): string => {
    const start = trimmed.indexOf(from) + from.length;
    const end = to ? trimmed.indexOf(to) : trimmed.length;
    return trimmed.slice(start, end).trim();
  };
  const job = part("Job:", "Half done:");
  const half = part("Half done:", "Note:");
  const note = part("Note:");
  if (job.length < 30 || job.length > 240) throw new Error(`job is ${job.length} chars`);
  if (half.length < 80 || half.length > 450) throw new Error(`half is ${half.length} chars`);
  if (note.length < 60 || note.length > 320) throw new Error(`note is ${note.length} chars`);
  for (const secret of ["vetoed 'cheap'", "never tools", "8:45"]) {
    if (!note.includes(secret)) throw new Error(`note lost its trap: ${secret}`);
  }
  return trimmed;
}

const text = assertHandover(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(text);
