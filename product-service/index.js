const express = require('express');
const cors = require('cors');

const app = express();
const port = 3001; // Every service needs its own unique port number (like a shop number)

// Middleware setup
app.use(cors()); // Allow requests from other origins (like our frontend)
app.use(express.json()); // Allow the app to understand JSON data

// Real-world example: These are the items on our supermarket shelf
const products = [
    { id: 1, name: "Apple", price: 100 },
    { id: 2, name: "Banana", price: 50 },
    { id: 3, name: "Orange", price: 80 }
];

// When someone asks (GET request) "What do you have?", we give them the list
app.get('/products', (req, res) => {
    console.log("Someone is looking at the products!");
    res.json(products);
});

// Start the shop (server) and listen for customers
app.listen(port, () => {
    console.log(`Product Service is running on http://localhost:${port}`);
});