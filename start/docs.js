import { readFileSync } from "node:fs";

// Read the API documentation. Give it a word, like "books", to get only that part.
export async function readDocs(word = "") {
  const place = process.env.DOCS;
  const file = place.startsWith("http")
    ? await (await fetch(place)).json()
    : JSON.parse(readFileSync(place, "utf8"));

  let text = "";
  for (const path in file.paths) {
    if (path.includes(word)) text += path + "\n" + JSON.stringify(file.paths[path]) + "\n\n";
  }
  const shapes = file.components?.schemas ?? file.definitions;
  return text + "Data shapes:\n" + JSON.stringify(shapes);
}
