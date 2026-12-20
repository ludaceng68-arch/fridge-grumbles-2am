// What the Fridge Grumbles at 2 AM (make.fun, free entry)
// Writes the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's 2 AM and that's your fourth stare tonight at the same three sauces — close the door, the answer isn't ripening in here.";
const MAX = 139;

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);

const dir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(dir, { recursive: true });
const path = join(dir, "entry.txt");
writeFileSync(path, LINE, "utf8");
if (readFileSync(path, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
console.log(LINE);
