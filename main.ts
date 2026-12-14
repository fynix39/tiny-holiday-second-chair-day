import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Second-Chair Day: sit in the chair nobody picks, give it the best view and one honest compliment, and let it feel chosen.";

if (line.length < 1 || line.length > 140)
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
