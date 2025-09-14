import React, { useState, useEffect } from 'react';
import {
  Typography,
  Paper,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';

const MoneyManager = () => {
  const [transactions, setTransactions] = useState(() => {
    try {
      const raw = localStorage.getItem('transactions');
      return raw ? JSON.parse(raw) : [
        { id: 1, type: 'income', description: 'Salary', amount: 4000 },
        { id: 2, type: 'expense', description: 'Rent', amount: 1500 },
        { id: 3, type: 'expense', description: 'Groceries', amount: 400 },
        { id: 4, type: 'expense', description: 'Utilities', amount: 200 },
        { id: 5, type: 'expense', description: 'Dining Out', amount: 300 },
      ];
    } catch (e) {
      return [
        { id: 1, type: 'income', description: 'Salary', amount: 4000 },
        { id: 2, type: 'expense', description: 'Rent', amount: 1500 },
        { id: 3, type: 'expense', description: 'Groceries', amount: 400 },
        { id: 4, type: 'expense', description: 'Utilities', amount: 200 },
        { id: 5, type: 'expense', description: 'Dining Out', amount: 300 },
      ];
    }
  });
  const [open, setOpen] = useState(false);
  const [transactionType, setTransactionType] = useState('income'); // 'income' or 'expense'
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleOpen = (type) => {
    setTransactionType(type);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setDescription('');
    setAmount('');
  };

  const handleAddTransaction = () => {
    if (description.trim() && amount > 0) {
      setTransactions([
        ...transactions,
        {
          id: Date.now(),
          type: transactionType,
          description,
          amount: parseFloat(amount),
        },
      ]);
      handleClose();
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed to persist transactions', e);
    }
  }, [transactions]);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const chartData = [
    { name: 'Income', value: totalIncome },
    { name: 'Expenses', value: totalExpenses },
  ];

  return (
    <Paper sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h6">Money Manager</Typography>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-around' }}>
        <Button variant="contained" color="primary" onClick={() => handleOpen('income')}>
          Add Income
        </Button>
        <Button variant="contained" color="secondary" onClick={() => handleOpen('expense')}>
          Add Expense
        </Button>
      </Box>
      <Typography variant="subtitle1" sx={{ mt: 2 }}>Recent Transactions</Typography>
      <List sx={{ flexGrow: 1, overflow: 'auto' }}>
        {transactions.slice(-5).reverse().map((t) => (
          <ListItem key={t.id}>
            <ListItemIcon>
              {t.type === 'income' ? <AddIcon color="success" /> : <RemoveIcon color="error" />}
            </ListItemIcon>
            <ListItemText
              primary={t.description}
              secondary={`$${t.amount.toFixed(2)}`}
            />
          </ListItem>
        ))}
      </List>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add New {transactionType === 'income' ? 'Income' : 'Expense'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Description"
            type="text"
            fullWidth
            variant="standard"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <TextField
            margin="dense"
            label="Amount"
            type="number"
            fullWidth
            variant="standard"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleAddTransaction}>Add</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default MoneyManager;
