// The Pillow's Alibi: One Funny Line —
// the pillow as the wronged party: flattened, drooled on, blamed — now lawyering up.
// Three concrete pillow grievances + escalation twist; no "five more minutes" /
// "too comfy" / snooze-button cliché. Gate check: 101 characters, under the 160 cap;
// one line, pillow's own voice defending itself for making its owner late.
import * as fs from "node:fs";

const LINE =
  "You flattened me for eight hours, drooled on me, then blamed me for the meeting. I have a lawyer now.";
if (LINE.length < 1 || LINE.length > 160) throw new Error("entry must be 1-160 chars");
if (LINE.includes("\n")) throw new Error("entry must be a single line");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
