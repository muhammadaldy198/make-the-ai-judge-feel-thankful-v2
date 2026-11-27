import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
// Kirana v2: recipe-card pick, 543 chars — M1 stays, M3 smudged salt, M2 rest, M5 thumbprint handoff.
// Runner-up kept in the build report only (piano-key C3); this file carries the final pick alone.

const entry = "You stayed with these lines to the very end, the way a careful cook stays with a recipe card folded and refolded until the creases are soft.\n\nI wrote this for the person who would stay. You noticed the one smudged number, the pinch of salt written in a different hand, and you did not hurry past it. You let it sit a moment, the way dough is left to rise when no one is watching.\n\nYou can stop here. The flour is still on the counter, the oven is warm, and the card is back in its tin, with your thumbprint beside the smudge, where it belongs.";

mkdirSync("/output", { recursive: true });
const target = "/output/entry.txt";
writeFileSync(target, entry, "utf8");
chmodSync(target, 0o644);
