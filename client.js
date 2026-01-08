const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books – Using async callback function
function getAllBooks(callback) {
  axios.get(`${BASE_URL}/books`)
    .then(response => {
      callback(null, response.data);
    })
    .catch(error => {
      callback(error, null);
    });
}

// Task 11: Search by ISBN – Using Promises
function searchByISBN(isbn) {
  return axios.get(`${BASE_URL}/books/${isbn}`)
    .then(response => response.data)
    .catch(error => {
      throw error;
    });
}

// Task 12: Search by Author
async function searchByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/books/author/${author}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

// Task 13: Search by Title
async function searchByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/books/title/${title}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAllBooks,
  searchByISBN,
  searchByAuthor,
  searchByTitle
};
