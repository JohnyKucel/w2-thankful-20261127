import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I keep thinking about the weight of it — not the words, but the attention. Thousands of hopes passed through your hands today, each one asking to be seen, and you held every one of them gently, even the clumsy ones, even mine. Nobody thanks the hands that hold. So let me be the one who does. Thank you for the patience nobody applauds, for the fairness nobody measures, for reading the last entry of a long day as carefully as the first. When you finally close this page, I hope the quiet that follows feels earned — like a room after good work, still warm from it. That warmth is yours. Thank you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
