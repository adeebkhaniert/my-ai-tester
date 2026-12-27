import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { askAI } from "./ai.js";
import { readDocs } from "./docs.js";

const word = process.argv[2];
const newFile = "tests/ai-" + word + ".spec.js";
if (existsSync(newFile)) throw new Error(newFile + " already exists. Rename it or delete it first.");

const answer = await askAI(`You are a careful software tester.
Write Playwright API tests in JavaScript for the documentation below.

RULES:
- Copy the style of my example.
- Every expected status code must come from the documentation.
- Create your own test data. Never change or delete data you didn't create.
- Delete what you create, if the API has a way to delete it.
- Test the good cases AND the bad cases.
- Reply with the code only.

MY EXAMPLE:
${readFileSync("tests/books.spec.js", "utf8")}

DOCUMENTATION:
${await readDocs(word)}`);

const code = answer.replace(/^```.*$/gm, "").trim() + "\n";
writeFileSync(newFile, code);
console.log("Saved " + newFile + ". Read it before you run it!");
