const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// let books list
let books = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: 2, title: "1984", author: "George Orwell" }
];

// GET /books - return all books
app.get('/books', (req, res) => res.json(books));

// GET /books/:id - return single book by id
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  // find book index
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" }); // book not found
  res.json(books[index]);
});

// POST /books - add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ message: "Bad input" });
  
  const newBook = { id: Date.now(), title, author };
  // add to list
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - update a book by id
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ message: "Bad input" });

  // find book index
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" }); // book not found

  books[index] = { id, title, author };
  res.json(books[index]);
});

// DELETE /books/:id - remove book by id
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  // find book index
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" }); // book not found

  // remove from array
  books.splice(index, 1);
  res.json({ message: "Book deleted" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
