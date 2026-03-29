const express = require('express');
const cors = require('cors');

const app = express();
// Notice the port is 3002. Every microservice MUST have a different port so they don't crash into each other.
const port = 3002; 

app.use(cors());
app.use(express.json()); // This allows our app to read data sent to it (like the item details)

// This array acts as our temporary shopping basket in the computer's memory
let cart = [];

// Action 1: Look inside the basket (GET request)
app.get('/cart', (req, res) => {
    console.log("Someone is checking their cart.");
    res.json(cart);
});

// Action 2: Put an item into the basket (POST request)
app.post('/cart', (req, res) => {
    const item = req.body; // The frontend will send the item details here
    cart.push(item);       // We drop it into our 'cart' array
    console.log("Added an item to the cart:", item.name);
    res.status(201).json({ message: "Item added successfully!", cart: cart });
});

// Action 3: Empty the basket (DELETE request) - happens after checkout
app.delete('/cart', (req, res) => {
    cart = []; // We clear the array
    console.log("Cart has been cleared.");
    res.json({ message: "Cart is now empty." });
});

// Start the cart service
app.listen(port, () => {
    console.log(`Cart Service is running on http://localhost:${port}`);
});