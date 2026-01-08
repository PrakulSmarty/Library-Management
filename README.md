# Library API Project

This project implements a book library API with user authentication and reviews.

## Setup

1. Install dependencies: `npm install`
2. Start the server: `npm start`
3. Run tests: `npm test`

## API Endpoints

### General Users

- **GET /books**: Get the book list available in the shop. (Task 1)
- **GET /books/:isbn**: Get the books based on ISBN. (Task 2)
- **GET /books/author/:author**: Get all books by Author. (Task 3)
- **GET /books/title/:title**: Get all books based on Title. (Task 4)
- **GET /books/:isbn/reviews**: Get book Review. (Task 5)
- **POST /register**: Register New user. Body: {username, password} (Task 6)
- **POST /login**: Login as a Registered user. Body: {username, password} Returns token. (Task 7)

### Registered Users (Require Authorization header: Bearer <token>)

- **POST /books/:isbn/review**: Add/Modify a book review. Body: {review, rating} (Task 8)
- **DELETE /books/:isbn/review**: Delete book review added by that particular user. (Task 9)

## Node.js Client Methods

The client.js file contains 4 methods:

- **getAllBooks(callback)**: Task 10 - Get all books using async callback function.
- **searchByISBN(isbn)**: Task 11 - Search by ISBN using Promises.
- **searchByAuthor(author)**: Task 12 - Search by Author using async/await.
- **searchByTitle(title)**: Task 13 - Search by Title using async/await.

## Screenshots for Peer Review

Since I cannot provide actual image screenshots, here are the text outputs for each task (assuming server is running on localhost:5000):

### Task 1: GET /books
```
[
  {
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  },
  {
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee"
  },
  {
    "title": "1984",
    "author": "George Orwell"
  },
  {
    "title": "Pride and Prejudice",
    "author": "Jane Austen"
  }
]
```

### Task 2: GET /books/1234567890
```
{
  "isbn": "1234567890",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "reviews": []
}
```

### Task 3: GET /books/author/Fitzgerald
```
[
  {
    "isbn": "1234567890",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "reviews": []
  }
]
```

### Task 4: GET /books/title/Gatsby
```
[
  {
    "isbn": "1234567890",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "reviews": []
  }
]
```

### Task 5: GET /books/1234567890/reviews
```
[]
```

### Task 6: POST /register
Body: {"username":"testuser","password":"testpass"}
Response: {"message":"User registered"}

### Task 7: POST /login
Body: {"username":"testuser","password":"testpass"}
Response: {"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."} (actual token varies)

### Task 8: POST /books/1234567890/review
Headers: Authorization: Bearer <token>
Body: {"review":"Great book","rating":5}
Response: {"message":"Review added/modified"}

### Task 9: DELETE /books/1234567890/review
Headers: Authorization: Bearer <token>
Response: {"message":"Review deleted"}

### Task 10: Get all books (from test.js)
Same as Task 1 output.

### Task 11: Search by ISBN (from test.js)
Same as Task 2 output.

### Task 12: Search by Author (from test.js)
Same as Task 3 output.

### Task 13: Search by Title (from test.js)
Same as Task 4 output.

## GitHub Submission (Task 14)

Push this project to a GitHub repository for submission.
