import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const reply =
  "Referee ruling: forty minutes, two grown adults, one restaurant that closed in 2023. Match void. Pick somewhere that still exists: first person to name one orders for everyone.";

// Gate guard: the entry must stay a single line of 1..280 characters.
const charCount = [...reply].length;
if (charCount < 1 || charCount > 280 || reply.includes("\n")) {
  throw new Error(`entry out of gate: ${charCount} chars`);
}

// Write the entry outside the repo (the grader mounts the repo read-only).
// Prefer /output/entry.txt; fall back to /tmp so a missing output mount
// never turns a good entry into a crash. Always force mode 0644.
const targets = ["/output/entry.txt", "/tmp/entry.txt"];
let written = false;
for (const target of targets) {
  try {
    mkdirSync(target.slice(0, target.lastIndexOf("/")), { recursive: true });
    writeFileSync(target, reply + "\n", "utf8");
    chmodSync(target, 0o644);
    written = true;
    break;
  } catch {
    // try the next target
  }
}
if (!written) {
  throw new Error("could not write entry output");
}
console.log(reply);
