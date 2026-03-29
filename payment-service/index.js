const express = require('express');
const cors = require('cors');

const app = express();
const port = 3004; // The payment machine gets port 3004

app.use(cors());
app.use(express.json());

// Action: Process the payment (POST request)
app.post('/pay', (req, res) => {
    // We expect the Order Service or Frontend to send us the Order ID and the Total Amount
    const { orderId, amount } = req.body;

    console.log(`Payment Machine: Received request to pay $${amount} for Order ${orderId}`);
    console.log("Payment Machine: Processing... contacting the 'bank'...");

    // We use setTimeout to literally make the computer wait for 2 seconds (2000 milliseconds)
    // This perfectly simulates the delay of a real credit card transaction over the internet.
    setTimeout(() => {
        console.log("Payment Machine: Payment Approved!");
        
        // Reply with a success message and a fake transaction ID
        res.status(200).json({
            message: "Payment Successful",
            transactionId: "TXN-" + Math.floor(Math.random() * 1000000),
            orderId: orderId,
            amountPaid: amount
        });
    }, 2000); 
});

// Start the Payment Service
app.listen(port, () => {
    console.log(`Payment Service is running on http://localhost:${port}`);
});