// Solana One-Liner Open — Variant B
// Angle: memecoin frenzy lives on Solana because a trade costs almost nothing
// and settles instantly — the joke coins are the network's busiest tenants.
// The program writes exactly one line of copy to entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "On Solana, a joke coin can find a million traders before lunch — each trade costs less than the crumb on your keyboard.";

const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
