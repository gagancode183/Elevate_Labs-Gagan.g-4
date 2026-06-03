# Books REST API

A simple REST API built using Node.js and Express to manage a list of books stored in-memory.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

The server will run on [http://localhost:3000](http://localhost:3000).

## Endpoints

- `GET /books` - Return all books as JSON
- `GET /books/:id` - Return a single book by ID
- `POST /books` - Add a new book (requires `title` and `author` in request body)
- `PUT /books/:id` - Update an existing book's details
- `DELETE /books/:id` - Delete a book by ID
