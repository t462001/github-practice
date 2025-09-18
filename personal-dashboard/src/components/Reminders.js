import React, { useState, useEffect } from 'react';
import { Typography, List, ListItem, ListItemText, ListItemButton, Checkbox, IconButton, TextField, Button, Box } from '@mui/material';
import { Edit, Delete, Save } from '@mui/icons-material';
import { getReminders, addReminder, deleteReminder, toggleReminder, updateReminder } from '../api/reminderApi';

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [editing, setEditing] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    const fetchReminders = async () => {
      const fetchedReminders = await getReminders();
      setReminders(fetchedReminders);
    };
    fetchReminders();
  }, []);

  const handleAdd = async () => {
    if (newReminder.trim() && newDueDate.trim()) {
      const addedReminder = await addReminder({ title: newReminder, dueDate: newDueDate });
      setReminders([...reminders, addedReminder]);
      setNewReminder('');
      setNewDueDate('');
    }
  };

  const handleDelete = async (id) => {
    await deleteReminder(id);
    setReminders(reminders.filter(r => r._id !== id));
  };

  const handleToggle = async (id) => {
    const updatedReminder = await toggleReminder(id);
    setReminders(reminders.map(r => r._id === id ? updatedReminder : r));
  };

  const startEditing = (reminder) => {
    setEditing(reminder._id);
    setEditText(reminder.title);
  };

  const handleEdit = async (id) => {
    const updatedReminder = await updateReminder(id, { title: editText });
    setReminders(reminders.map(r => r._id === id ? updatedReminder : r));
    setEditing(null);
    setEditText('');
  };

  return (
    <div>
      <Typography variant="h6">Reminders & To-Dos</Typography>
      <Box sx={{ display: 'flex', mb: 2, gap: 1 }}>
        <TextField
          label="New Reminder"
          value={newReminder}
          onChange={(e) => setNewReminder(e.target.value)}
          size="small"
          fullWidth
        />
        <TextField
          label="Due Date"
          type="date"
          value={newDueDate}
          onChange={(e) => setNewDueDate(e.target.value)}
          size="small"
          InputLabelProps={{
            shrink: true,
          }}
        />
        <Button onClick={handleAdd} variant="contained">Add</Button>
      </Box>
      <List>
        {reminders.map((reminder) => (
          <ListItem key={reminder._id} disablePadding dense>
            <ListItemButton>
              <Checkbox
                edge="start"
                checked={reminder.completed}
                onChange={() => handleToggle(reminder._id)}
                sx={{ mr: 1 }}
                inputProps={{ 'aria-label': `toggle reminder ${reminder._id}` }}
              />
              {editing === reminder._id ? (
                <TextField
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  size="small"
                  sx={{ flexGrow: 1 }}
                />
              ) : (
                <ListItemText primary={reminder.title} secondary={new Date(reminder.dueDate).toLocaleDateString()} sx={{ textDecoration: reminder.completed ? 'line-through' : 'none' }} />
              )}
              {editing === reminder._id ? (
                <IconButton onClick={() => handleEdit(reminder._id)}><Save /></IconButton>
              ) : (
                <IconButton onClick={() => startEditing(reminder)}><Edit /></IconButton>
              )}
              <IconButton onClick={() => handleDelete(reminder._id)}><Delete /></IconButton>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default Reminders;
