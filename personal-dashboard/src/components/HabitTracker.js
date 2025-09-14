import React, { useState, useEffect } from 'react';
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Checkbox,
  Box,
  Chip,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';

const HabitTracker = () => {
  const [habits, setHabits] = useState(() => {
    try {
      const raw = localStorage.getItem('habits');
      return raw ? JSON.parse(raw) : [
        { id: 1, name: 'Drink 8 glasses of water', completed: false, streak: 3 },
        { id: 2, name: 'Read for 30 minutes', completed: false, streak: 5 },
        { id: 3, name: 'Exercise for 20 minutes', completed: false, streak: 0 },
      ];
    } catch (e) {
      return [
        { id: 1, name: 'Drink 8 glasses of water', completed: false, streak: 3 },
        { id: 2, name: 'Read for 30 minutes', completed: false, streak: 5 },
        { id: 3, name: 'Exercise for 20 minutes', completed: false, streak: 0 },
      ];
    }
  });
  const [newHabit, setNewHabit] = useState('');

  const handleToggle = (id) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id === id) {
          const completed = !habit.completed;
          // Simple streak logic: increment on completion, do nothing on un-completion for now.
          // A more robust implementation would handle date tracking.
          const streak = completed ? habit.streak + 1 : habit.streak;
          return { ...habit, completed, streak };
        }
        return habit;
      })
    );
  };

  const handleAddHabit = () => {
    if (newHabit.trim() !== '') {
      setHabits([
        ...habits,
        {
          id: Date.now(),
          name: newHabit,
          completed: false,
          streak: 0,
        },
      ]);
      setNewHabit('');
    }
  };

  const handleDeleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  useEffect(() => {
    try {
      localStorage.setItem('habits', JSON.stringify(habits));
    } catch (e) {
      console.error('Failed to persist habits', e);
    }
  }, [habits]);

  return (
    <div>
      <Typography variant="h6">Habit Tracker</Typography>
      <Box sx={{ display: 'flex', mb: 2 }}>
        <TextField
          label="New Habit"
          variant="outlined"
          size="small"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddHabit()}
          sx={{ flexGrow: 1, mr: 1 }}
        />
        <Button
          variant="contained"
          onClick={handleAddHabit}
          startIcon={<AddIcon />}
        >
          Add
        </Button>
      </Box>
      <List>
        {habits.map((habit) => (
          <ListItem key={habit.id} disablePadding dense>
            <ListItemButton>
              <Checkbox
                edge="start"
                checked={habit.completed}
                onChange={() => handleToggle(habit.id)}
                sx={{ mr: 2 }}
                inputProps={{ 'aria-label': `toggle ${habit.name}` }}
              />
              <ListItemText primary={habit.name} />
              <Chip label={`Streak: ${habit.streak}`} size="small" sx={{ mr: 1 }} />
              <IconButton
                edge="end"
                aria-label="delete"
                onClick={() => handleDeleteHabit(habit.id)}
              >
                <DeleteIcon />
              </IconButton>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default HabitTracker;