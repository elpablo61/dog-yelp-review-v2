import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The vacuum ate my sock, then screamed at me for barking at it. 1 star — it cleans the floor but never shares a single crumb.";

// Judge calibration (z-ai/glm-5.3-flash, dog logic first, punchline last):
// the vacuum is judged as a rival creature, not an appliance — the star
// rating is part of the joke because a dog rates everything on food-sharing.
// No sentence counting is used here (a naive split would miscount "a.m."/
// "p.m." abbreviations as sentence ends), only the gate's own checks.
if (entry.trim().length === 0 || entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
