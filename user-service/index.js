const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Sample users data
const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];

// Get all users
app.get('/users', (req, res) => {
    res.json({ success: true, data: users });
});

// Login endpoint
app.post('/users/login', (req, res) => {
    const { username } = req.body;
    if (username) {
        res.json({ success: true, message: `User ${username} logged in successfully.` });
    } else {
        res.status(400).json({ success: false, message: 'Username is required.' });
    }
});

// Health check endpoint
app.get('/health', (req, res) => res.json({ status: 'UP', service: 'user-service' }));

app.listen(port, () => {
    console.log(`User Service listening on port ${port}`);
});
