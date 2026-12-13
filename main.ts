// Human review entry: writes the one-line review for the make.fun gate.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Being human is fun, but sadly there is no skip button, no pause button, and definitely no customer service. Three stars.";

if (review.length < 1 || review.length > 180) throw new Error("gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
