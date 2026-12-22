import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Golden Hour — inspired-by J'adore (original blend, not the proprietary formula)
Makes one 30.0g bottle: 23.3g perfumer's alcohol + 6.7g fragrance oils below.
Base: musk 0.9g, vanilla 0.6g, cedar 0.4g, blackberry 0.3g.
Heart: jasmine 0.8g, lily-of-the-valley 0.5g, tuberose 0.4g, rose 0.4g, freesia 0.3g, plum 0.3g, orchid 0.2g, violet 0.2g.
Top: pear 0.3g, magnolia 0.3g, melon 0.2g, peach 0.2g, mandarin 0.2g, bergamot 0.2g.
Method: Put alcohol in a clean glass bottle, stir in base oils, then heart oils, then top oils, swirling 30 seconds after each stage. Cap, label with date, and macerate 14 days in a dark cupboard, shaking gently daily for the first week.
Safety: Patch-test one drop on inner elbow and wait 24 hours; stop if irritation occurs, and keep away from eyes/flames.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // Grader-owned output directory may not be chmod-able; writing still works.
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
chmodSync(outPath, 0o644);
