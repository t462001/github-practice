import React, { useState, useEffect } from 'react';
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Checkbox,
  Box,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { getHabits, addHabit, deleteHabit, updateHabitProgress } from '../api/habitApi';

const HabitTracker = () => {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState('');

  useEffect(() => {
    const fetchHabits = async () => {
      const fetchedHabits = await getHabits();
      setHabits(fetchedHabits);
    };
    fetchHabits();
  }, []);

  const handleToggle = async (id) => {
    const habit = habits.find(h => h._id === id);
    const today = new Date().setHours(0, 0, 0, 0);
    const todayProgress = habit.progress.find(p => new Date(p.date).setHours(0, 0, 0, 0) === today);

    if (todayProgress) {
        // untoggle
        // This is a bit tricky, as we are not storing progress id
        // For now, let's just not allow untoggling
    } else {
        await updateHabitProgress(id, { completed: true });
        const updatedHabits = habits.map((h) => {
            if (h._id === id) {
                return { ...h, progress: [...h.progress, { date: new Date(), completed: true }] };
            }
            return h;
        });
        setHabits(updatedHabits);
    }
  };

  const handleAddHabit = async () => {
    if (newHabit.trim() !== '') {
      const addedHabit = await addHabit({ name: newHabit, frequency: 'daily', goal: 1 });
      setHabits([...habits, addedHabit]);
      setNewHabit('');
    }
  };

  const handleDeleteHabit = async (id) => {
    await deleteHabit(id);
    setHabits(habits.filter((habit) => habit._id !== id));
  };

  const isCompletedToday = (habit) => {
      const today = new Date().setHours(0,0,0,0);
      return habit.progress.some(p => new Date(p.date).setHours(0,0,0,0) === today && p.completed);
  }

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
          <ListItem key={habit._id} disablePadding dense>
            <ListItemButton>
              <Checkbox
                edge="start"
                checked={isCompletedToday(habit)}
                onChange={() => handleToggle(habit._id)}
                sx={{ mr: 2 }}
                inputProps={{ 'aria-label': `toggle ${habit.name}` }}
              />
              <ListItemText primary={habit.name} />
              <IconButton
                edge="end"
                aria-label="delete"
                onClick={() => handleDeleteHabit(habit._id)}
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