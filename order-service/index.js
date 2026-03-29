const express = require('express');
const cors = require('cors');
const axios = require('axios'); // 'axios' is the phone we use to call other microservices

const app = express();
const port = 3003; // Order service gets port 3003

app.use(cors());
app.use(express.json());

// In Azure Cloud, URLs will change. So we use Environment Variables.
// If the variable is not set (like on our local laptop), it defaults to localhost.
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';
const CART_SERVICE_URL = process.env.CART_SERVICE_URL || 'http://localhost:3002';

// Action: Checkout and generate the bill (POST request)
app.post('/checkout', async (req, res) => {
    try {
        console.log("Cashier: Starting checkout process...");

        // Step 1: Call the Cart Service to see what is in the basket
        const cartResponse = await axios.get(`${CART_SERVICE_URL}/cart`);
        const cartItems = cartResponse.data;

        if (cartItems.length === 0) {
            return res.status(400).json({ message: "Cart is empty. Cannot checkout." });
        }

        // Step 2: Call the Product Service to get the official current prices
        const productResponse = await axios.get(`${PRODUCT_SERVICE_URL}/products`);
        const allProducts = productResponse.data;

        // Step 3: Calculate the total bill
        let totalAmount = 0;
        const orderDetails = [];

        for (const cartItem of cartItems) {
            // Find the actual product price from the catalog (Never trust the frontend with prices!)
            const actualProduct = allProducts.find(p => p.id === cartItem.id);
            if (actualProduct) {
                totalAmount += actualProduct.price;
                orderDetails.push({ name: actualProduct.name, price: actualProduct.price });
            }
        }

        // Step 4: Tell the Cart Service to clear the basket (we are buying them now)
        await axios.delete(`${CART_SERVICE_URL}/cart`);

        // Step 5: Print the final receipt
        const receipt = {
            orderId: "ORD-" + Math.floor(Math.random() * 10000), // Generate a random order number
            items: orderDetails,
            totalAmount: totalAmount,
            status: "Order Created - Pending Payment"
        };

        console.log("Cashier: Checkout complete. Order ID:", receipt.orderId);
        res.status(200).json(receipt); // Give the receipt to the frontend

    } catch (error) {
        // If any service is down or there is an issue, handle it gracefully
        console.error("Cashier Error:", error.message);
        res.status(500).json({ message: "Checkout failed because a service is down.", error: error.message });
    }
});

// Start the Order Service
app.listen(port, () => {
    console.log(`Order Service is running on http://localhost:${port}`);
});