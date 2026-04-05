const express = require('express');
const cors = require('cors');
const app = express();
const port = 3003;

app.use(cors());
app.use(express.json());

const orders = [];

// Place an order
app.post('/orders', (req, res) => {
    const { userId, productId } = req.body;
    if (userId && productId) {
        const order = { id: orders.length + 1, userId, productId, status: 'Confirmed' };
        orders.push(order);
        res.json({ success: true, message: 'Order placed successfully', data: order });
    } else {
        res.status(400).json({ success: false, message: 'userId and productId are required.' });
    }
});

// Get all orders
app.get('/orders', (req, res) => {
    res.json({ success: true, data: orders });
});

app.get('/health', (req, res) => res.json({ status: 'UP', service: 'order-service' }));

app.listen(port, () => {
    console.log(`Order Service listening on port ${port}`);
});
