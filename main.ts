import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Establish the gentle glow, then deliver the courtroom punchline.
const setup = "★★★★★: its glow whispers sleep, ";
const punchline = "its 6:30 shriek calls court to order, snooze grants nine minutes' parole.";
const review = setup + punchline;

if (review.length === 0) throw new Error("Review must not be empty.");
if ([...review].length > 140) throw new Error("Review must be at most 140 characters.");
if (/[\r\n\u2028\u2029]/u.test(review)) throw new Error("Review must not contain line breaks.");
if (Buffer.byteLength(review, "utf8") !== 115) throw new Error("Review must be exactly 115 UTF-8 bytes.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
