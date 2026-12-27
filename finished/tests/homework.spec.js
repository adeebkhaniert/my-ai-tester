// Lesson 8, "Your turn": the test the AI forgot.
import { test, expect } from "@playwright/test";

test("ordering a book makes the stock go down", async ({ request }) => {
  const added = await request.post("/books", { data: { title: "Stock Test Book", price: 10, stock: 5 } });
  const book = await added.json();

  const ordered = await request.post("/orders", { data: { bookId: book.id, quantity: 2 } });
  expect(ordered.status()).toBe(201);

  const answer = await request.get("/books/" + book.id);
  const after = await answer.json();
  expect(after.stock).toBe(3);

  await request.delete("/books/" + book.id);
});
