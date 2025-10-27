// where all logic for handling book-related requests will reside
const Book = require("../schemas/bookSchema"); // imports schema/model to interact with MongoDB 

// Get all books
exports.getAllBooks = async (req, res) => { // export a function to get all books 
    try{ // try block to handle potential errors 
        const books = await Book.find(); // fetch all book documents from the databse 
        res.status(200).json(books); // send the list of books as JSON response
    }
    catch(error){ // catch any erros that occure 
        res.status(500).json({message : "❌ Error fetching books", erros}); // send 500 error response if something goes wrong
    }
};

// Get a book by id 
exports.getBookById = async (req, res) => {
    try{ // start a try block to handle potential errors 
        const book = await Book.findById(req.params.id); // fetch book document by its id
        if(!book) return res.status(404).json({message: "Book not found"}); // if book not found send 404 response 
        res.json(book); // send the book as JSON response to client (Postman/browser)
    }
    catch(error) { // catch any errors that occur
        res.status(500).json({message: "❌ Error fetching book", error});// send 500 error response if something goes wrong 
    }
};

// Create a new book
exports.createBook = async (req, res) => { // export a function to create a new book 
    try{ // start a try block to handle potential errors
        const {title, author, read } = req.body; // destructure title, author, read from request body
        if(!title || !author) { // check if title or author is missing 
            return res.status(400).json({message: "Title and author are required"}); // send 400 bad request response
        }
        const book = new Book ({ title, author, read }); // create a new book instance 
        await book.save(); // save the new book to the MongoDB 
        res.status(201).json(book); // send the saved book as JSON  with 201 created status
    }
    catch(error) { // catch errors 
        res.status(500).json({message: "❌ Error creating book", error}); // send 500 error response if something goes wrong
    }
};

// Update a book by id
exports.updateBook = async (req, res) => { // export a function to update a book 
    try { // start try block 
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { // find a book by id and update with request body 
            new: true, // return the updated document
            runValidators: true // apply schema validator rules 
        });
        if (!book) return res.status(404).json({message: "Book not found"}); // if book not found send 404 response
        res.json(book); // send the updated book as JSON 
    }
    catch(error) { // catch erros 
        res.status(500).json({message: "❌ Error updating book", error}); // send 500 error response if something goes wrong
    }
};

// delete a book by id
exports.deleteBook = async (req, res) => { // export a function to delete a book 
    try { // start try block 
        const book = await Book.findByIdAndDelete(req.params.id); // find a book by id and delete it 
        if (!book) return res.status(404).json({message: "Book not found"}); // if book not found send 404 response
        res.json({ message: "Book deleted successfully"}); // send confirmation message as JSON 
    }
    catch(error) { // catch errors 
        res.status(500).json({message: error.message}); // return 500 with error message 
    }
};