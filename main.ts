import { mkdirSync, writeFileSync } from "node:fs";

// One tiny holiday: a crisp name plus a celebration anyone can do today.
const entry =
  "Second-Chair Day: sit in the chair nobody picks, give it the best view and one honest compliment, and let it feel chosen.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
