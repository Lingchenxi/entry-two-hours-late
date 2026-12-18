// Two Hours Late — make.fun entry.
// One line, at most 25 words, written to /output/entry.txt.
// Angle: the alarm clock won a boundaries negotiation.
// Therapy language applied to snoozing makes it sound mature.
// Short, believable, self-deprecating: the winning recipe so far.
// Revised once for rhythm before submitting.
// Submission pass 2026-12-18: a meeting about boundaries reframes
// oversleeping as a negotiation the alarm clock legitimately won.
// It won is the shortest possible confession, and the funniest.
// The apology comes first, so the excuse lands as charm, not lies.
// Two hours is a lot; the line owns it instead of minimizing it.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Sorry I'm two hours late — my alarm and I had a meeting about boundaries, and it won.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.
