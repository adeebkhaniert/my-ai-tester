import { test, expect } from "@playwright/test";

test("I can get one book", async ({ request }) => {
  const answer = await request.get("/books/1");
  expect(answer.status()).toBe(200);

  const book = await answer.json();
  expect(book.title).toBe("The Quiet River");
});

test("a book that doesn't exist gives 404", async ({ request }) => {
  const answer = await request.get("/books/999999");
  expect(answer.status()).toBe(404);
});

test("I can add a book and delete it", async ({ request }) => {
  const added = await request.post("/books", { data: { title: "My Test Book", price: 10 } });
  expect(added.status()).toBe(201);
  const book = await added.json();
  expect(book.title).toBe("My Test Book");

  const deleted = await request.delete("/books/" + book.id);
  expect(deleted.status()).toBe(204);

  const again = await request.get("/books/" + book.id);
  expect(again.status()).toBe(404);
});

test("a book without a title is refused", async ({ request }) => {
  const answer = await request.post("/books", { data: { price: 10 } });
  expect(answer.status()).toBe(400);
});
