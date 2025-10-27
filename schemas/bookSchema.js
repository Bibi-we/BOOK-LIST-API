const mongoose = require("mongoose");

// Define the structure (schema) for book documents
const bookSchema = new mongoose.Schema({
    title:{ 
        type: String,
        required: true, // every book must have a title
    },
    author:{
        type: String,
        required: true, // every book must have an author
    },
    read:{
        type: Boolean,
        default: false, // by default, books are marked as unread
    },
});

// Create and export the model based on the schema
module.exports = mongoose.model("Book", bookSchema);