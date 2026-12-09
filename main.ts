import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Biscuit, 5 AM: doorbell rang, I sprinted in, barked the intruder off the porch. It was a leaf. 4 stars — the bell works nights and has never once tipped in treats.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
