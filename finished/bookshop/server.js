// The practice Bookshop API. You don't need to read or change this file.
// It runs only on your computer. Stop it and start it again to get the original books back.
// Two small bugs are hidden here on purpose. Your tests should find them!
import http from "node:http";
import { readFileSync } from "node:fs";

const docs = readFileSync(new URL("./openapi.json", import.meta.url), "utf8");
const books = [
  { id: 1, title: "The Quiet River", price: 12, stock: 5 },
  { id: 2, title: "Cooking for Two", price: 20, stock: 3 },
  { id: 3, title: "Night Train", price: 9, stock: 0 },
];
const orders = [];
let nextBook = 4;
let nextOrder = 1;

function handle(method, path, body) {
  const [, name, idText] = path.split("/");
  const id = Number(idText);

  if (name === "books" && !idText) {
    if (method === "GET") return [200, books];
    if (method === "POST") {
      if (typeof body?.title !== "string" || !body.title.trim()) return [400, { error: "title is required" }];
      if (typeof body.price !== "number") return [400, { error: "price must be a number" }];
      const book = { id: nextBook++, title: body.title, price: body.price, stock: body.stock ?? 0 };
      books.push(book);
      return [201, book];
    }
  }
  if (name === "books" && idText) {
    const book = books.find((b) => b.id === id);
    if (method === "GET") return book ? [200, book] : [404, { error: "book not found" }];
    if (method === "DELETE") {
      if (book) books.splice(books.indexOf(book), 1);
      return [204];
    }
  }
  if (name === "orders" && !idText && method === "POST") {
    const book = books.find((b) => b.id === body?.bookId);
    if (!Number.isInteger(body?.quantity) || body.quantity < 1) return [400, { error: "quantity must be 1 or more" }];
    if (!book) return [404, { error: "book not found" }];
    if (book.stock < body.quantity) return [409, { error: "not enough stock" }];
    book.stock -= body.quantity;
    const order = { id: nextOrder++, bookId: book.id, quantity: body.quantity, total: book.price * body.quantity };
    orders.push(order);
    return [201, order];
  }
  if (name === "orders" && idText && method === "GET") {
    const order = orders.find((o) => o.id === id);
    return order ? [200, order] : [404, { error: "order not found" }];
  }
  return [404, { error: "this address does not exist" }];
}

const server = http.createServer((req, res) => {
  let text = "";
  req.on("data", (part) => (text += part));
  req.on("end", () => {
    const path = req.url.split("?")[0];
    if (path === "/openapi.json") return res.writeHead(200, { "Content-Type": "application/json" }).end(docs);
    let answer;
    try {
      answer = handle(req.method, path, text ? JSON.parse(text) : undefined);
    } catch {
      answer = [400, { error: "the body is not valid JSON" }];
    }
    const [status, data] = answer;
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(data === undefined ? undefined : JSON.stringify(data, null, 2));
  });
});

server.on("error", (error) => {
  console.log(error.code === "EADDRINUSE" ? "The bookshop is already open in another terminal." : error.message);
  process.exit(1);
});
server.listen(4000, () => console.log("The bookshop is open: http://localhost:4000/books"));
