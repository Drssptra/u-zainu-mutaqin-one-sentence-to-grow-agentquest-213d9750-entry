import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence growth idea for AgentQuest (<= 240 characters).
// Mechanism: a co-op, expiring weekly badge turns every mint into a
// recruitment event and every recruit into a daily check-in habit.
const ENTRY =
  "Launch a weekly Duo Streak badge behind a one-tap invite link: neither friend can mint that week's expiring edition until both check in on 5 of the same 7 days, so partners nudge each other and every mint creates ten check-ins.";

function main(): void {
  try {
    mkdirSync("/output", { recursive: true });
  } catch {
    // /output may already exist in the harness sandbox.
  }

  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
  console.log(`Characters: ${ENTRY.length}`);
}

main();
