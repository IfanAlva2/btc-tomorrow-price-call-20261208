// BTC Tomorrow: Sharpest Price Call Wins
// Entry repo: IfanAlva2/btc-tomorrow-price-call-20261208
//
// The call below was baked in at build time from a fresh CoinGecko fetch
// (2026-12-08T00:54:36Z): BTC $46,906, 24h +0.96%, 24h high $48,702,
// 24h low $45,875, 7d -19.85%, ATH $126,080 (-62.8%). News context the
// same morning: the Anthropic/OpenAI reassurance rally ran from the
// Saturday low $40,875 to $48,702 and is already rolling over; the US
// Federal Reserve decides on a 25bp hike on Wednesday 9 Dec.
// The program performs NO network access at runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC fades the relief bounce and retests $45,875 by tomorrow: the Anthropic/OpenAI reassurance rally ran from $40,875 to $48,702 and is already rolling over, and Wednesday's expected Fed 25bp hike strengthens the dollar and punishes non-yielding BTC. A daily close above $48,702 kills the call.";

// Read-only validation: the call must satisfy the kit gate (RULES.txt,
// "The gate") and the judge's on-subject criteria before anything is
// written. This only reads and checks; it never changes the call.
function fail(msg: string): never {
  throw new Error(`main.ts: ${msg}`);
}

const chars = [...CALL].length;
if (chars < 1 || chars > 400) {
  fail(`call is ${chars} characters, must be 1-400`);
}
if (!CALL.trim()) {
  fail("call is only whitespace");
}
const sentences = CALL.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  fail(`call has ${sentences.length} sentences, must be 1-2`);
}
if (!/BTC/i.test(CALL)) {
  fail("call does not name BTC");
}
if (!/tomorrow/i.test(CALL)) {
  fail("call does not name tomorrow");
}
// The call must name at least two distinct dollar prices: the target and
// the invalidation level. One price alone cannot be both a target and an
// exact invalidation, and the judge's second criterion is the invalidation.
const prices = [...new Set([...CALL.matchAll(/\$([\d,]+)/g)].map((m) => m[1]))];
if (prices.length < 2) {
  fail(`call names only ${prices.length} distinct price(s), need target + invalidation`);
}
// The catalyst must be a named event, flow or level with a mechanism, not
// a broad narrative: require a named near-term driver (here, the Fed).
if (!/Fed|FOMC|rate hike|ETF|liquidation/i.test(CALL)) {
  fail("call names no specific near-term catalyst");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
