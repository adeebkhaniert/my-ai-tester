const answer = await fetch("http://localhost:4000/books/1");
const book = await answer.json();

console.log(answer.status);
console.log(book);
