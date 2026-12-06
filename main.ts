// Bitcoin price call for 00:00 UTC on 8 December 2026 (Node, standard
// library only). The call is a fixed string: every run writes the exact
// same bytes to the output file, so the entry is fully deterministic.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The call: one definite price for 00:00 UTC on 8 December 2026, followed
// by one sentence of reasoning. Researched on 6 December 2026, when spot
// traded near $43,200 after a record $4B capitulation day.
const ENTRY =
  '$44,800 at 00:00 UTC on 8 December 2026. ' +
  'After a record $4B capitulation day, $3.62B of liquidations and ' +
  'Fear & Greed at 6 flushed sellers out, price drifts back toward ' +
  'the $45,884 resistance while $715.6M of ETF outflows cap the bounce.';

// The gate only accepts UTF-8 text of 1 to 280 characters that is not
// only white space, so refuse to write anything outside those bounds.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
