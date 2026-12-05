// Bitcoin Price Call: One Number, One Case — entrypoint.
// Writes one short forecast (1-280 chars) for BTC/USD at 21:00 WIB
// (14:00 UTC) on 5 December 2026: one specific price plus the
// reasoning behind it.
//
// The call: $41,200. The tape at 19:36 WIB is $42,265, down from
// $44,511 at 16:30 WIB — about $750 an hour of forced selling on the
// quantum-encryption panic, with no bid underneath. Eighty-four more
// minutes at that pace is about $1,050 lower, landing near $41,200.
// The risk is named, not hidden: a short squeeze off the $42,000
// round number would break the tape and prove this wrong.
//
// No randomness, no clock, no network: the same bytes are written on
// every run.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// $41,200 by 21:00 WIB. Bitcoin fell $44,511 to $42,265 in three hours — about $750 an hour — on forced selling with no bid underneath; 84 more minutes at that pace lands near $41,200. Risk: a short squeeze off $42,000 breaks the tape.
const TEXT =
  "$41,200 by 21:00 WIB. Bitcoin fell $44,511 to $42,265 in three hours — about $750 an hour — on forced selling with no bid underneath; 84 more minutes at that pace lands near $41,200. Risk: a short squeeze off $42,000 breaks the tape.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Fail fast with one clear message: a bad entry must never be
// written, and a failed run must say exactly which gate broke.
function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. Returns the character
// count so the caller can report it after a successful write.
function validateText(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 280) {
    fail(`forecast must be 1-280 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    fail("forecast must not be only whitespace");
  }
  return count;
}

const chars = validateText(TEXT);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
// Read back and verify the written bytes are exactly the forecast, so a
// silent write failure can never ship a wrong or truncated entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== TEXT) {
  fail("read-back mismatch: entry.txt does not equal the forecast");
}
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
