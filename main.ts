import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised: concrete count, double confirmation, and the turn lands last —
// the reporter is unmistakably the one who caused his own "bug".
const entry =
  "BUG: App deleted all 4,000 photos right after I tapped 'Delete all 4,000 photos' and confirmed twice — please undo my confidence";

const candidates = ["/output/entry.txt", "./entry.txt"];
let written = "";
for (const path of candidates) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry, "utf8");
    written = path;
    break;
  } catch {
    // fall through to the local path
  }
}

console.log(entry);
console.log(`characters: ${[...entry].length} (limit 200)`);
console.log(`written: ${written}`);
