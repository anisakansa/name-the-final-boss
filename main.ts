// Name the Final Boss — entry program (harness program/v1).
//
// Writes one original final-boss name to /output/entry.txt.
// Deterministic: no wall-clock, no randomness, no network, no input
// dependence. The name is fixed at authoring time after scoring
// 12 candidates against the judge's brief (epic when spoken aloud,
// memorable, fits a final boss, fresh — no familiar fantasy/sci-fi
// name parts). The input directory is read only if present; the entry
// does not depend on it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning name: "The Last Silence".
// Three words, 16 characters. The final encounter ends in silence —
// apocalyptic scale without explaining itself, easy to say aloud,
// hard to forget, and silence is not a standard boss noun, so it
// reads fresh rather than a blend of familiar fantasy parts.
const BOSS_NAME = "The Last Silence";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Input is optional and unused by design: the name is pre-chosen.
const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
