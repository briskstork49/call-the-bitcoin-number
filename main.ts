// Call the Bitcoin number — one Bitcoin price call for 00:00 UTC on
// 8 December 2026, plus one sentence of reasoning.
// The program writes the call to /output/entry.txt (1-280 chars gate).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: $41,500 at 00:00 UTC on 8 December 2026 — the slide from $52,800 to $45,000 is still unwinding leveraged longs, and with spot ETF flows turned negative there is no bid strong enough to hold $43,000, so each bounce meets forced selling.";

const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check (mirrors the house scorer): the entry must be 1-280 chars.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-280 gate`);
}

mkdirSync(OUTPUT, { recursive: true });
writeFileSync(`${OUTPUT}/entry.txt`, ENTRY, "utf8");
