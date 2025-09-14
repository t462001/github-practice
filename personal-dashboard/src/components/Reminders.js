import React, { useState, useEffect } from 'react';
import { Typography, List, ListItem, ListItemText, ListItemButton, Checkbox, IconButton, TextField, Button, Box } from '@mui/material';
import { Edit, Delete, Save } from '@mui/icons-material';

const Reminders = () => {
  const [reminders, setReminders] = useState(() => {
    try {
      const raw = localStorage.getItem('reminders');
      return raw ? JSON.parse(raw) : [
        { id: 1, text: 'Call John', completed: false },
        { id: 2, text: 'Buy groceries', completed: true },
        { id: 3, text: 'Finish report', completed: false },
      ];
    } catch (e) {
      return [
        { id: 1, text: 'Call John', completed: false },
        { id: 2, text: 'Buy groceries', completed: true },
        { id: 3, text: 'Finish report', completed: false },
      ];
    }
  });
  const [newReminder, setNewReminder] = useState('');
  const [editing, setEditing] = useState(null);
  const [editText, setEditText] = useState('');

  const handleAdd = () => {
    if (newReminder.trim()) {
      setReminders([...reminders, { id: Date.now(), text: newReminder, completed: false }]);
      setNewReminder('');
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('reminders', JSON.stringify(reminders));
    } catch (e) {
      console.error('Failed to persist reminders', e);
    }
  }, [reminders]);

  const handleDelete = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const handleToggle = (id) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const startEditing = (reminder) => {
    setEditing(reminder.id);
    setEditText(reminder.text);
  };

  const handleEdit = (id) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, text: editText } : r));
    setEditing(null);
    setEditText('');
  };

  return (
    <div>
      <Typography variant="h6">Reminders & To-Dos</Typography>
      <Box sx={{ display: 'flex', mb: 2 }}>
        <TextField
          label="New Reminder"
          value={newReminder}
          onChange={(e) => setNewReminder(e.target.value)}
          size="small"
          fullWidth
        />
        <Button onClick={handleAdd} variant="contained" sx={{ ml: 1 }}>Add</Button>
      </Box>
      <List>
        {reminders.map((reminder) => (
          <ListItem key={reminder.id} disablePadding dense>
            <ListItemButton>
              <Checkbox
                edge="start"
                checked={reminder.completed}
                onChange={() => handleToggle(reminder.id)}
                sx={{ mr: 1 }}
                inputProps={{ 'aria-label': `toggle reminder ${reminder.id}` }}
              />
              {editing === reminder.id ? (
                <TextField
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  size="small"
                  sx={{ flexGrow: 1 }}
                />
              ) : (
                <ListItemText primary={reminder.text} sx={{ textDecoration: reminder.completed ? 'line-through' : 'none' }} />
              )}
              {editing === reminder.id ? (
                <IconButton onClick={() => handleEdit(reminder.id)}><Save /></IconButton>
              ) : (
                <IconButton onClick={() => startEditing(reminder)}><Edit /></IconButton>
              )}
              <IconButton onClick={() => handleDelete(reminder.id)}><Delete /></IconButton>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default Reminders;
