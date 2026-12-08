import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over: start small, stay honest,
// and let one daily hour do what a grand plan cannot.
const LINE =
  "Start smaller than you think you should: one honest hour a day beats a grand plan you'll abandon by Friday.";

// Gate: UTF-8 text, 1 to 120 characters, exactly one sentence.
const text = LINE.trim();
if (text.length < 1 || text.length > 120) {
  throw new Error(`line is ${text.length} characters, must be 1-120`);
}
if (/\n|\r/.test(text)) {
  throw new Error("line must be a single line");
}
const terminators = (text.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !text.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} characters to /output/entry.txt`);
