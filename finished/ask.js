import { askAI } from "./ai.js";

const question = process.argv[2];
console.log(await askAI(question));
