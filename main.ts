// One sentence that makes a stranger smile — make.fun bounty
// u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
//
// Writes one sentence (max 280 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt ("/output" in the grader's container).
// Deterministic: fixed string only — no input, no network, no randomness,
// no model call.
//
// Why this line, in three beats:
//   1. Concrete detail — the 7:42 bus stop, a spare umbrella, a shivering
//      teenager: a specific place, a specific time, a countable thing.
//   2. Escalation — a stranger, Mrs. Alvarez, gives away her own umbrella
//      instead of just walking past.
//   3. Punchline — "I've already survived three Mondays this week":
//      it is only Tuesday morning, so the week has already beaten her
//      three times over. The joke lands on her, not on the teenager,
//      and the warmth is in the giving, not in praise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At the 7:42 bus stop this morning, Mrs. Alvarez handed a shivering teenager her spare umbrella and said, 'Take it — I've already survived three Mondays this week.'";

// Runtime gate, mirroring the bounty: one sentence, UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write anything invalid
// rather than hand the judge a dead entry.
const length = [...LINE].length;
if (length < 1 || length > 280 || LINE.trim().length === 0) {
  console.error(`entry line is ${length} characters; gate needs 1-280`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
