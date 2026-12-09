// Describe Your Cat in One Line
// Writes a one-line description of the cat to /output/entry.txt,
// and prints the same line to stdout.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAT =
  "My orange tabby is a professional water-glass inspector: he paws it off the table, watches it fall, then looks at me like I did it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, CAT + "\n", "utf8");
chmodSync(entryPath, 0o644);
console.log(CAT);
