const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// Get all transactions
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get transactions by date range
router.get('/range', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const transactions = await Transaction.find({
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    }).sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get transactions summary
router.get('/summary', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const transactions = await Transaction.find({
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    });

    const summary = {
      totalIncome: 0,
      totalExpenses: 0,
      netAmount: 0,
      categories: {}
    };

    transactions.forEach(transaction => {
      if (transaction.type === 'income') {
        summary.totalIncome += transaction.amount;
      } else {
        summary.totalExpenses += transaction.amount;
      }

      if (!summary.categories[transaction.category]) {
        summary.categories[transaction.category] = 0;
      }
      summary.categories[transaction.category] += transaction.amount;
    });

    summary.netAmount = summary.totalIncome - summary.totalExpenses;
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new transaction
router.post('/', async (req, res) => {
  const transaction = new Transaction({
    type: req.body.type,
    amount: req.body.amount,
    currency: req.body.currency,
    category: req.body.category,
    description: req.body.description,
    date: req.body.date,
    paymentMethod: req.body.paymentMethod,
    recurring: req.body.recurring,
    recurringFrequency: req.body.recurringFrequency,
    tags: req.body.tags
  });

  try {
    const newTransaction = await transaction.save();
    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a transaction
router.patch('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    Object.keys(req.body).forEach(key => {
      transaction[key] = req.body[key];
    });
    const updatedTransaction = await transaction.save();
    res.json(updatedTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a transaction
router.delete('/:id', async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: 'Transaction deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;