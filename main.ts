import { mkdirSync, writeFileSync } from "node:fs";

// One deterministic loading-screen tip for everyday adult life.
const tip =
  "Tip: Fold laundry today, or your bedroom chair unlocks its final form: a wardrobe with trust issues.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
