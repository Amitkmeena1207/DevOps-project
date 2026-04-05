const express = require('express');
const cors = require('cors');
const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

// Sample products data with Flipkart style rich content
const products = [
    { id: 101, name: 'ASUS ROG Strix', category: 'Laptops', price: 125000, rating: 4.8, reviews: 342, image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500' },
    { id: 102, name: 'iPhone 15 Pro Max', category: 'Mobiles', price: 145000, rating: 4.9, reviews: 1024, image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500' },
    { id: 103, name: 'Sony WH-1000XM5', category: 'Audio', price: 29990, rating: 4.7, reviews: 856, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500' },
    { id: 104, name: 'Samsung 4K Smart TV', category: 'Electronics', price: 85000, rating: 4.6, reviews: 450, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500' },
    { id: 105, name: 'Nike Air Max', category: 'Fashion', price: 10500, rating: 4.5, reviews: 189, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' }
];

// Get all products
app.get('/products', (req, res) => {
    res.json({ success: true, data: products });
});

app.get('/health', (req, res) => res.json({ status: 'UP', service: 'product-service' }));

app.listen(port, () => {
    console.log(`Product Service listening on port ${port}`);
});
