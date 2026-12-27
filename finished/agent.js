import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import readline from "node:readline/promises";
import { askAI } from "./ai.js";
import { readDocs } from "./docs.js";

const task = process.argv[2];
const human = readline.createInterface({ input: process.stdin, output: process.stdout });
const testFile = "tests/agent.spec.js";

// The tools: the only things our agent can do.
const tools = {
  async read_docs(input) {
    return await readDocs(input);
  },
  async save_tests(input) {
    console.log("\n" + input + "\n");
    const reply = await human.question("Save this test file? Type y, or tell me what to change: ");
    if (reply !== "y") return "NOT saved. The tester said: " + reply;
    writeFileSync(testFile, input);
    return "Saved.";
  },
  async run_tests() {
    const run = spawnSync("npx playwright test " + testFile + " --reporter=list", { shell: true, encoding: "utf8" });
    console.log(run.stdout);
    return run.stdout;
  },
};

const instructions = `You are a careful API tester. You work in small steps, one tool at a time.

YOUR TOOLS:
- read_docs: read the API documentation. input: a word from the address, like "books"
- save_tests: save your Playwright test file. input: the full code of the file
- run_tests: run your test file. input: ""
- finish: stop, and tell the tester what you found. input: your short report

RULES:
- Read the documentation first. Every expected status code must come from it.
- Write one test for every good case AND one for every error case in the documentation.
- Create your own test data. Never change or delete data you didn't create. Clean up after each test.
- Write JavaScript. Start with: import { test, expect } from "@playwright/test";
- Use short addresses, like request.get("/books/1").
- When a test fails, compare it with the documentation. If your test is wrong, fix it.
- If the API is wrong, KEEP the failing test and report a bug. Never change a test just to make it pass.

Reply with JSON only: {"why": "one short sentence", "tool": "tool name", "input": "text"}

TASK: ${task}
`;

let diary = "";
for (let step = 1; step <= 12; step++) {
  const reply = await askAI(instructions + "\nWHAT HAPPENED SO FAR:\n" + diary, { responseMimeType: "application/json" });
  const { why, tool, input } = JSON.parse(reply);
  console.log("\nStep " + step + ": " + tool + " - " + why);

  if (tool === "finish") {
    console.log("\nREPORT:\n" + input);
    break;
  }
  const result = tools[tool] ? await tools[tool](input) : "There is no tool with this name.";
  diary += "\nStep " + step + ": " + tool + "\nInput: " + input + "\nResult: " + result + "\n";
}
human.close();
