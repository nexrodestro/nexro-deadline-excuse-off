// The funniest deadline excuse: the deadline was routed to the cheapest
// model to save tokens, and the saving is the joke — it is still thinking,
// it costs $0.00 a minute, and it is worth every cent.
// This program does exactly one thing: it writes the excuse line to /output/entry.txt.
// The text is a fixed literal with no dates, no randomness and no environment reads,
// so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I routed your deadline to the cheapest model; it is still thinking, it costs $0.00 a minute, and it is worth every cent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
