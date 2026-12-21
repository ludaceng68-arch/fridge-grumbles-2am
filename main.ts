// What the Fridge Grumbles at 2 AM (make.fun, free entry)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "It's 2 a.m., you're squinting barefoot into my light again, and three cold dumplings hide behind the ketchup like they owe you rent.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
