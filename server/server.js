const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Temporarily skip database connection for testing
console.log('Running in test mode without database connection');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/habits', require('./routes/habits'));
app.use('/api/reminders', require('./routes/reminders'));
app.use('/api/books', require('./routes/books'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/journal', require('./routes/journal'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Personal Dashboard API is running', status: 'ok' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});