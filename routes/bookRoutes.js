const express = require("express"); // import express to create a router 
const router = express.Router(); // create a new router instance 

// import controller functions to handle book-related requests
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require("../controllers/bookController"); // import functions from bookController.js

// get all books
router.get("/", getAllBooks); // when get /api/books is called, execute getAllBooks function(url path relative to the router/api/books)

// get a single book by id
router.get("/:id", getBookById); // when get /api/books/:id is called, execute getBookById function 

// create a new book 
router.post("/", createBook); // when post /api/books is called, execute createBook function 

// update a book by id
router.put("/:id", updateBook); // when put /api/books/:id is called, execute updateBook function

// delete a book by id 
router.delete("/:id", deleteBook); // when delete /api/books/:id is called, execute deleteBook function 

module.exports = router; // export the router so it can be used in index.js 