const API_BASE = 'http://localhost:5000';

let currentToken = localStorage.getItem('token');
let currentUsername = localStorage.getItem('username');
let currentBookIsbn = null;

// DOM Elements
const homeSection = document.getElementById('home-section');
const authSection = document.getElementById('auth-section');
const booksList = document.getElementById('books-list');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const searchResults = document.getElementById('search-results');
const reviewSection = document.getElementById('review-section');
const reviewsList = document.getElementById('reviews-list');
const reviewForm = document.getElementById('review-form');
const deleteReviewBtn = document.getElementById('delete-review-btn');
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const authStatus = document.getElementById('auth-status');
const logoutBtn = document.getElementById('logout-btn');
const usernameDisplay = document.getElementById('username-display');

// Navigation
document.getElementById('home-btn').addEventListener('click', () => showSection('home'));
document.getElementById('auth-btn').addEventListener('click', () => showSection('auth'));

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    if (homeSection.classList.contains('active')) {
        loadBooks();
    }
});

// Functions
function showSection(section) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(`${section}-section`).classList.add('active');
    if (section === 'home') {
        loadBooks();
    }
}

function updateAuthUI() {
    if (currentToken && currentUsername) {
        usernameDisplay.textContent = `Welcome, ${currentUsername}`;
        logoutBtn.classList.remove('hidden');
        reviewForm.classList.remove('hidden');
        deleteReviewBtn.classList.remove('hidden');
    } else {
        usernameDisplay.textContent = '';
        logoutBtn.classList.add('hidden');
        reviewForm.classList.add('hidden');
        deleteReviewBtn.classList.add('hidden');
    }
}

async function loadBooks() {
    try {
        const response = await fetch(`${API_BASE}/books`);
        const books = await response.json();
        displayBooks(books, booksList);
    } catch (error) {
        console.error('Error loading books:', error);
    }
}

function displayBooks(books, container) {
    container.innerHTML = '';
    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.image}" alt="Cover of ${book.title}" class="book-img">
            <h4>${book.title}</h4>
            <p>by ${book.author}</p>
            <button class="view-reviews-btn" data-isbn="${book.isbn}"><i class="fas fa-eye"></i> View Reviews</button>
        `;
        card.querySelector('.view-reviews-btn').addEventListener('click', () => viewReviews(book.isbn));
        container.appendChild(card);
    });
}

function displaySearchResults(data) {
    searchResults.innerHTML = '';
    const books = Array.isArray(data) ? data : [data];
    books.forEach(book => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `
            <div class="book-card">
                <img src="${book.image}" alt="Cover of ${book.title}" class="book-img">
                <h4>${book.title}</h4>
                <p>by ${book.author}</p>
                <p>ISBN: ${book.isbn}</p>
            </div>
            <div class="reviews-section">
                <h5>Reviews:</h5>
                ${book.reviews && book.reviews.length > 0 ? book.reviews.map(r => `<div class="review-item"><strong>${r.user}:</strong> ${r.review} (${r.rating}/5)</div>`).join('') : '<p>No reviews yet.</p>'}
            </div>
        `;
        searchResults.appendChild(item);
    });
}

function displayReviews(reviews) {
    reviewsList.innerHTML = '';
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p>No reviews yet.</p>';
    } else {
        reviews.forEach(review => {
            const card = document.createElement('div');
            card.className = 'review-card';
            card.innerHTML = `
                <p><strong>${review.user}:</strong> ${review.review}</p>
                <p>Rating: ${review.rating}/5</p>
            `;
            reviewsList.appendChild(card);
        });
    }
    reviewSection.classList.remove('hidden');
}

async function viewReviews(isbn) {
    console.log('Viewing reviews for', isbn);
    alert('Viewing reviews for ' + isbn);
    currentBookIsbn = isbn;
    try {
        const response = await fetch(`${API_BASE}/books/${isbn}/reviews`);
        const reviews = await response.json();
        displayReviews(reviews);
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

// Search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

searchBtn.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if (!query) return;

    let data;
    if (/^\d{10,13}$/.test(query)) {
        // ISBN search
        console.log('Searching ISBN:', query);
        try {
            const response = await fetch(`${API_BASE}/books/${query}`);
            if (response.ok) {
                data = await response.json();
                console.log('ISBN result:', data);
            } else {
                searchResults.innerHTML = '<p>No results found.</p>';
                return;
            }
        } catch (error) {
            console.error('ISBN search error:', error);
            searchResults.innerHTML = '<p>Error during search.</p>';
            return;
        }
    } else {
        // Search both author and title
        console.log('Searching author and title for:', query);
        try {
            const [authorResponse, titleResponse] = await Promise.all([
                fetch(`${API_BASE}/books/author/${encodeURIComponent(query)}`),
                fetch(`${API_BASE}/books/title/${encodeURIComponent(query)}`)
            ]);

            const authorResults = authorResponse.ok ? await authorResponse.json() : [];
            const titleResults = titleResponse.ok ? await titleResponse.json() : [];

            const allResults = [...authorResults, ...titleResults];
            // Remove duplicates by ISBN
            data = allResults.filter((book, index, arr) => 
                arr.findIndex(b => b.isbn === book.isbn) === index
            );
            console.log('Combined results:', data);
        } catch (error) {
            console.error('Author/title search error:', error);
            searchResults.innerHTML = '<p>Error during search.</p>';
            return;
        }
    }

    displaySearchResults(data);
});

// Auth
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;

    try {
        const response = await fetch(`${API_BASE}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();
        authStatus.textContent = data.message || 'Registration failed';
        alert(data.message || 'Registration failed');
        if (response.ok) {
            registerForm.reset();
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration error: ' + error.message);
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();
        if (response.ok) {
            currentToken = data.token;
            localStorage.setItem('token', currentToken);
            localStorage.setItem('username', username);
            currentUsername = username;
            updateAuthUI();
            loginForm.reset();
            showSection('home');
            alert('Login successful');
        } else {
            authStatus.textContent = data.message || 'Login failed';
            alert('Login failed: ' + (data.message || 'Invalid credentials'));
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login error: ' + error.message);
    }
});

logoutBtn.addEventListener('click', () => {
    currentToken = null;
    currentUsername = null;
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    updateAuthUI();
});

// Reviews
reviewForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentToken || !currentBookIsbn) {
        alert('Please login and select a book to review.');
        return;
    }

    const review = document.getElementById('review-text').value;
    const rating = document.getElementById('rating').value;

    console.log('Submitting review:', { review, rating, isbn: currentBookIsbn, token: currentToken });

    try {
        const response = await fetch(`${API_BASE}/books/${currentBookIsbn}/review`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentToken}`
            },
            body: JSON.stringify({ review, rating })
        });
        const data = await response.json();
        console.log('Review response:', data);
        alert(data.message || 'Review submitted');
        if (response.ok) {
            reviewForm.reset();
            viewReviews(currentBookIsbn); // Refresh reviews
        }
    } catch (error) {
        console.error('Review submission error:', error);
        alert('Error submitting review: ' + error.message);
    }
});

deleteReviewBtn.addEventListener('click', async () => {
    if (!currentToken || !currentBookIsbn) {
        alert('Please login and select a book.');
        return;
    }

    console.log('Deleting review for', currentBookIsbn);

    try {
        const response = await fetch(`${API_BASE}/books/${currentBookIsbn}/review`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${currentToken}`
            }
        });
        const data = await response.json();
        console.log('Delete response:', data);
        alert(data.message || 'Review deleted');
        if (response.ok) {
            viewReviews(currentBookIsbn); // Refresh reviews
        }
    } catch (error) {
        console.error('Delete review error:', error);
        alert('Error deleting review: ' + error.message);
    }
});
