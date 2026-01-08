const { getAllBooks, searchByISBN, searchByAuthor, searchByTitle } = require('./client');

// Task 10: Get all books – Using async callback function
getAllBooks((err, data) => {
  if (err) {
    console.error('Task 10 Error:', err.message);
  } else {
    console.log('Task 10: Get all books');
    console.log(JSON.stringify(data, null, 2));
  }
});

// Task 11: Search by ISBN – Using Promises
searchByISBN('1234567890')
  .then(data => {
    console.log('Task 11: Search by ISBN 1234567890');
    console.log(JSON.stringify(data, null, 2));
  })
  .catch(err => {
    console.error('Task 11 Error:', err.message);
  });

// Task 12: Search by Author
(async () => {
  try {
    const data = await searchByAuthor('Fitzgerald');
    console.log('Task 12: Search by Author Fitzgerald');
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Task 12 Error:', err.message);
  }
})();

// Task 13: Search by Title
(async () => {
  try {
    const data = await searchByTitle('Gatsby');
    console.log('Task 13: Search by Title Gatsby');
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Task 13 Error:', err.message);
  }
})();
