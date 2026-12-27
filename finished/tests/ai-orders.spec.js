import { test, expect } from "@playwright/test";

test("I can get one order", async ({ request }) => {
  const bookRes = await request.post("/books", { data: { title: "Order Test Book", price: 10, stock: 5 } });
  const book = await bookRes.json();

  const added = await request.post("/orders", { data: { bookId: book.id, quantity: 2 } });
  expect(added.status()).toBe(201);
  const order = await added.json();

  const answer = await request.get("/orders/" + order.id);
  expect(answer.status()).toBe(200);

  const fetchedOrder = await answer.json();
  expect(fetchedOrder.id).toBe(order.id);

  await request.delete("/books/" + book.id);
});

test("an order that doesn't exist gives 404", async ({ request }) => {
  const answer = await request.get("/orders/999999");
  expect(answer.status()).toBe(404);
});

test("I can order a book and verify the total", async ({ request }) => {
  const bookRes = await request.post("/books", { data: { title: "Priced Book", price: 15, stock: 10 } });
  const book = await bookRes.json();

  const added = await request.post("/orders", { data: { bookId: book.id, quantity: 3 } });
  expect(added.status()).toBe(201);
  const order = await added.json();
  expect(order.total).toBe(45);

  await request.delete("/books/" + book.id);
});

test("an order without a quantity is refused", async ({ request }) => {
  const bookRes = await request.post("/books", { data: { title: "Some Book", price: 10, stock: 5 } });
  const book = await bookRes.json();

  const answer = await request.post("/orders", { data: { bookId: book.id } });
  expect(answer.status()).toBe(400);

  await request.delete("/books/" + book.id);
});

test("an order with quantity below 1 is refused", async ({ request }) => {
  const bookRes = await request.post("/books", { data: { title: "Some Book", price: 10, stock: 5 } });
  const book = await bookRes.json();

  const answer = await request.post("/orders", { data: { bookId: book.id, quantity: 0 } });
  expect(answer.status()).toBe(400);

  await request.delete("/books/" + book.id);
});

test("ordering a non-existent book gives 404", async ({ request }) => {
  const answer = await request.post("/orders", { data: { bookId: 999999, quantity: 1 } });
  expect(answer.status()).toBe(404);
});

test("ordering more than available stock gives 409", async ({ request }) => {
  const bookRes = await request.post("/books", { data: { title: "Limited Book", price: 10, stock: 2 } });
  const book = await bookRes.json();

  const answer = await request.post("/orders", { data: { bookId: book.id, quantity: 5 } });
  expect(answer.status()).toBe(409);

  await request.delete("/books/" + book.id);
});
