// Kitchen Perfumery: Inspired-by Bleu Perfume Recipe — a make.fun entry.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Citrus and mint open it, cedar and sandalwood carry it, incense dries it down.
// Original proportions from public note families, not a copied formula.
const line =
  "Inspired-by bleu-style kitchen perfume (original blend, public notes only): 70g perfumer's alcohol; lemon oil 1.2g, grapefruit 1.0g, mint 0.4g, ginger 0.5g, cedarwood 1.6g, sandalwood 1.2g, incense 0.6g. Mix oils, add alcohol, rest 14 days in the dark, shake daily. Patch-test on inner elbow 24h before wearing; keep away from flame and eyes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
