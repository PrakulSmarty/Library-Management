const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.redirect('/index.html');
});

const PORT = 5000;
const SECRET_KEY = 'your_secret_key';

// Sample data
let books = [
  {
    isbn: "1234567890",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    image: "https://covers.openlibrary.org/b/isbn/9780743273565.jpg",
    reviews: [
      { user: "alice", review: "A timeless classic!", rating: 5 },
      { user: "bob", review: "Great storytelling.", rating: 4 },
      { user: "charlie", review: "Must read.", rating: 5 },
      { user: "diana", review: "Beautiful prose.", rating: 5 },
      { user: "eve", review: "Changed my perspective.", rating: 4 }
    ]
  },
  {
    isbn: "0987654321",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    image: "https://covers.openlibrary.org/b/isbn/9780061120084.jpg",
    reviews: [
      { user: "frank", review: "Powerful message.", rating: 5 },
      { user: "grace", review: "Eye-opening.", rating: 4 },
      { user: "henry", review: "Classic literature.", rating: 5 },
      { user: "ivy", review: "Emotional read.", rating: 5 },
      { user: "jack", review: "Highly recommend.", rating: 4 }
    ]
  },
  {
    isbn: "1122334455",
    title: "1984",
    author: "George Orwell",
    image: "https://covers.openlibrary.org/b/isbn/9780451524935.jpg",
    reviews: [
      { user: "kate", review: "Disturbing and relevant.", rating: 5 },
      { user: "liam", review: "Thought-provoking.", rating: 4 },
      { user: "mia", review: "Essential reading.", rating: 5 },
      { user: "noah", review: "Chilling.", rating: 4 },
      { user: "olivia", review: "Masterpiece.", rating: 5 }
    ]
  },
  {
    isbn: "5566778899",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    image: "https://covers.openlibrary.org/b/isbn/9780486284736.jpg",
    reviews: [
      { user: "parker", review: "Witty and charming.", rating: 5 },
      { user: "quinn", review: "Romantic classic.", rating: 4 },
      { user: "ryan", review: "Love the characters.", rating: 5 },
      { user: "sara", review: "Timeless.", rating: 5 },
      { user: "taylor", review: "Enjoyable.", rating: 4 }
    ]
  },
  {
    isbn: "1111222233",
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    image: "https://covers.openlibrary.org/b/isbn/9780747532699.jpg",
    reviews: [
      { user: "ursula", review: "Magical adventure!", rating: 5 },
      { user: "victor", review: "Great for kids.", rating: 4 },
      { user: "wendy", review: "Imaginative.", rating: 5 },
      { user: "xavier", review: "Fun read.", rating: 4 },
      { user: "yara", review: "Classic series start.", rating: 5 }
    ]
  },
  {
    isbn: "4444555566",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    image: "https://covers.openlibrary.org/b/isbn/9780316769488.jpg",
    reviews: [
      { user: "zane", review: "Honest and raw.", rating: 4 },
      { user: "anna", review: "Relatable.", rating: 5 },
      { user: "ben", review: "Coming-of-age story.", rating: 4 },
      { user: "clara", review: "Memorable.", rating: 5 },
      { user: "david", review: "Influential.", rating: 4 }
    ]
  },
  {
    isbn: "7777888899",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    image: "https://covers.openlibrary.org/b/isbn/9780547928227.jpg",
    reviews: [
      { user: "ella", review: "Epic fantasy.", rating: 5 },
      { user: "finn", review: "Adventure awaits.", rating: 4 },
      { user: "gina", review: "Wonderful world.", rating: 5 },
      { user: "harry", review: "Great characters.", rating: 4 },
      { user: "iris", review: "Timeless tale.", rating: 5 }
    ]
  },
  {
    isbn: "0000111122",
    title: "The Da Vinci Code",
    author: "Dan Brown",
    image: "https://covers.openlibrary.org/b/isbn/9780307474278.jpg",
    reviews: [
      { user: "jason", review: "Thrilling mystery.", rating: 4 },
      { user: "kira", review: "Page-turner.", rating: 5 },
      { user: "leo", review: "Intriguing.", rating: 4 },
      { user: "maya", review: "Suspenseful.", rating: 5 },
      { user: "nina", review: "Exciting.", rating: 4 }
    ]
  },
  {
    isbn: "3333444455",
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: "https://covers.openlibrary.org/b/isbn/9780062315007.jpg",
    reviews: [
      { user: "oscar", review: "Inspirational.", rating: 5 },
      { user: "paula", review: "Life-changing.", rating: 4 },
      { user: "quentin", review: "Motivational.", rating: 5 },
      { user: "rachel", review: "Beautiful story.", rating: 4 },
      { user: "sam", review: "Follow your dreams.", rating: 5 }
    ]
  },
  {
    isbn: "6666777788",
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://covers.openlibrary.org/b/isbn/9780735211292.jpg",
    reviews: [
      { user: "tina", review: "Practical advice.", rating: 5 },
      { user: "ulrich", review: "Helpful habits.", rating: 4 },
      { user: "vera", review: "Life-changing.", rating: 5 },
      { user: "will", review: "Great insights.", rating: 4 },
      { user: "xena", review: "Highly recommend.", rating: 5 }
    ]
  }
];

let users = [];

// Middleware for authentication
const authenticateToken = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied' });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Task 1: Get the book list available in the shop
app.get('/books', (req, res) => {
  const bookList = books.map(book => ({ isbn: book.isbn, title: book.title, author: book.author, image: book.image }));
  res.json(bookList);
});

// Task 2: Get the books based on ISBN
app.get('/books/:isbn', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// Task 3: Get all books by Author
app.get('/books/author/:author', (req, res) => {
  const authorBooks = books.filter(b => b.author.toLowerCase().includes(req.params.author.toLowerCase()));
  res.json(authorBooks);
});

// Task 4: Get all books based on Title
app.get('/books/title/:title', (req, res) => {
  const titleBooks = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  res.json(titleBooks);
});

// Task 5: Get book Review
app.get('/books/:isbn/reviews', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book.reviews);
});

// Task 6: Register New user
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) return res.status(400).json({ message: 'User already exists' });

  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ username, password: hashedPassword });
  res.status(201).json({ message: 'User registered' });
});

// Task 7: Login as a Registered user
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ username }, SECRET_KEY);
  res.json({ token });
});

// Task 8: Add/Modify a book review
app.post('/books/:isbn/review', authenticateToken, (req, res) => {
  const { review, rating } = req.body;
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const existingReview = book.reviews.find(r => r.user === req.user.username);
  if (existingReview) {
    existingReview.review = review;
    existingReview.rating = rating;
  } else {
    book.reviews.push({ user: req.user.username, review, rating });
  }
  res.json({ message: 'Review added/modified' });
});

// Task 9: Delete book review added by that particular user
app.delete('/books/:isbn/review', authenticateToken, (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const reviewIndex = book.reviews.findIndex(r => r.user === req.user.username);
  if (reviewIndex === -1) return res.status(404).json({ message: 'Review not found' });

  book.reviews.splice(reviewIndex, 1);
  res.json({ message: 'Review deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
