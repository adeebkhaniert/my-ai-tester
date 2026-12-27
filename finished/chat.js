import readline from "node:readline";
import { askAI } from "./ai.js";
import { readDocs } from "./docs.js";

const docs = await readDocs();
let history = "";

console.log("Ask me about the API. Press Ctrl+C to stop.");
process.stdout.write("\nYou: ");

for await (const question of readline.createInterface({ input: process.stdin })) {
  const answer = await askAI(`You help software testers. Use simple English and short answers.
Answer ONLY from the API documentation below.
If the answer is not there, say "That's not in the documentation."

DOCUMENTATION:
${docs}

OUR CHAT SO FAR:
${history}

QUESTION: ${question}`);

  console.log("AI: " + answer.trim());
  history += "Tester: " + question + "\nYou: " + answer + "\n";
  process.stdout.write("\nYou: ");
}
