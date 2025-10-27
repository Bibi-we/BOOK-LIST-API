require("dotenv").config(); // load enviroment variables from .env file
const express = require("express");// import express framework, lets app read JSON data from requests 
const mongoose = require("mongoose");// connects to MongoDB Atlas 

const app = express(); // create an instance of Express 
const PORT = process.env.PORT || 3001; // sets the port for server(i.e render)to listen on , also runs locally on my device

// Middleware to parse JSON data 
app.use(express.json());

// connect to MongoDB Atlas 
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("connected to MongoDB Atlas"))
    .catch((err) => console.error("❌ Error  connecting to MongoDB Atlas:", err));

// creates a simple test endpoint to verify the server is working 
app.get("/", (req, res) => {
    res.send("📚welcome to Book List API")
});

// impports book-related requests (get,put,post,delete) from routes/bookRoutes.js
const bookRoutes = require ("./routes/bookRoutes");
app.use("/api/books", bookRoutes); // mounts the book routes at /api/books

//starts the express server and listens on the defined port, once running API is accessed at localhost:3001 
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
})
