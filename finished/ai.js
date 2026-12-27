process.loadEnvFile();

const MODEL = "gemini-flash-lite-latest";
const ADDRESS = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";

// Send a question to the AI and get its answer back as text.
export async function askAI(question, settings = {}) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    const answer = await fetch(ADDRESS, {
      method: "POST",
      headers: { "x-goog-api-key": process.env.GEMINI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: question }] }], generationConfig: settings }),
    });
    const data = await answer.json();
    if (answer.ok) return data.candidates[0].content.parts.map((part) => part.text ?? "").join("");

    // 429 and 503 mean "too busy". Wait a little and try again.
    if (answer.status !== 429 && answer.status !== 503) throw new Error(data.error.message);
    console.log("The AI is busy. Trying again in " + attempt * 10 + " seconds...");
    await new Promise((done) => setTimeout(done, attempt * 10000));
  }
  throw new Error("The AI is still busy. Please try again later.");
}
