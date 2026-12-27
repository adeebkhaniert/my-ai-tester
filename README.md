# Build your own AI test agent (absolute beginner)

The project for the free video course by Adeeb Khan. You build automatic API tests, a chatbot that knows your API, an AI that writes tests, and a small AI test agent. No coding or AI experience needed.

- **`start`**: open this folder in Visual Studio Code and work here.
- **`finished`**: all the code from the course, to compare with yours.

The practice Bookshop API runs only on your computer, so you can't break anything. **Two small bugs are hidden in it on purpose.** Your tests should find them.

## The lessons

| Lesson | You make | You run |
|---|---|---|
| 1. Set up your computer | `.env` | `npm install` |
| 2. What is an API? | | `npm run shop` (leave it open) |
| 3. Your first code | `hello.js`, `first-call.js` | `node hello.js`, `node first-call.js` |
| 4. Your first automatic test | `tests/books.spec.js` | `npx playwright test` |
| 5. Three more tests | `tests/books.spec.js` | `npx playwright show-report` |
| 6. Talk to an AI | `ask.js` | `node ask.js "What is an API?"` |
| 7. A chatbot that knows your API | `chat.js` | `node chat.js` |
| 8. Let AI write your tests | `write-tests.js` | `node write-tests.js orders` |
| 9. Your AI test agent | `agent.js` | `node agent.js "Test adding, getting and deleting books. Check every rule in the documentation."` |
| 10. Use it with your own API | `.env` | `node chat.js` |

## Help: common problems

**"node is not recognized" or "command not found"**
Close Visual Studio Code and open it again. If it still happens, install Node again from nodejs.org (the LTS version).

**Windows says "running scripts is disabled on this system"**
In the terminal, click the small arrow next to the plus button and choose **Command Prompt**. Then try again.

**"ENOENT ... .env"**
The code can't find your `.env` file. Is it in the same folder as `ai.js`? Is the name exactly `.env`, and not `.env.txt` or `.env.example`?

**"API key not valid"**
Open `.env` and check your key: no spaces, no quotes, everything on one line after `GEMINI_API_KEY=`. Then save the file. If you made the key just now, wait one minute and try again.

**"fetch failed" or "ECONNREFUSED"**
The bookshop is closed. Open a terminal, type `npm run shop`, and leave that terminal open.

**"The AI is busy. Trying again..."**
The free plan has limits. Wait. If it stops with an error, try again after a few minutes, or tomorrow if you used it a lot today.

**The AI's tests look different from the ones in the video**
That's normal. An AI doesn't write the same text every time. Read the tests with the five questions from lesson 8.

**A test fails**
Read "Expected" and "Received". Then check the documentation. Is the test wrong, or did you find a bug?

**I want the original books back**
Click the terminal where the shop runs, press Ctrl+C, and type `npm run shop` again.

## Use it with your own API

1. Ask if you may use AI with your company's documentation, and which AI. On Gemini's free plan, Google may use what you send to improve its products.
2. In `.env`, change `API` (the address of your **test** system) and `DOCS` (the link to its Swagger/OpenAPI **JSON** file, or a file name in this folder).
3. In `playwright.config.js`, delete the `webServer` part. It only starts the bookshop.
4. Change the addresses in `tests/books.spec.js` to your own API. The AI copies the style of this file.
5. Always read the tests before you say yes.

**My API needs a login.** Add a line to `.env`, like `TOKEN=your-test-token`, and change the `use` line in `playwright.config.js`:

```js
use: {
  baseURL: process.env.API,
  extraHTTPHeaders: { Authorization: "Bearer " + process.env.TOKEN },
},
```

**Is my documentation a YAML file?** Open it at editor.swagger.io, choose File, then "Convert and save as JSON".

## The five questions for every AI-written test

1. Whose data does it use? It should make its own.
2. Does it clean up?
3. Are the status codes in the documentation?
4. Does it really check something?
5. What's missing?

MIT License
