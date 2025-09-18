import React, { useState, useEffect } from 'react';
import { Box, List, ListItem, ListItemButton, ListItemText, IconButton, 
         TextField, Button, Dialog, DialogTitle, DialogContent, 
         DialogActions, CircularProgress, Alert, Chip } from '@mui/material';
import { Delete, Add } from '@mui/icons-material';
import { habitService } from '../services';

const HabitTracker = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [newHabit, setNewHabit] = useState({
    name: '',
    description: '',
    frequency: 'daily',
    goal: 0
  });

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    setLoading(true);
    try {
      const data = await habitService.getAll();
      setHabits(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch habits');
    }
    setLoading(false);
  };

  const handleAddHabit = async () => {
    try {
      const habit = await habitService.create(newHabit);
      setHabits([...habits, habit]);
      setOpen(false);
      setNewHabit({ name: '', description: '', frequency: 'daily', goal: 0 });
    } catch (err) {
      setError('Failed to add habit');
    }
  };

  const handleDeleteHabit = async (id) => {
    try {
      await habitService.delete(id);
      setHabits(habits.filter(habit => habit.id !== id));
    } catch (err) {
      setError('Failed to delete habit');
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      {error && <Alert severity="error">{error}</Alert>}
      
      <Button 
        variant="contained" 
        startIcon={<Add />}
        onClick={() => setOpen(true)}
        sx={{ mb: 2 }}
      >
        Add Habit
      </Button>

      <List>
        {habits.map((habit) => (
          <ListItem
            key={habit.id}
            disablePadding
            secondaryAction={
              <IconButton 
                edge="end" 
                onClick={() => handleDeleteHabit(habit.id)}
              >
                <Delete />
              </IconButton>
            }
          >
            <ListItemButton>
              <ListItemText 
                primary={habit.name}
                secondary={habit.description}
              />
              <Chip label={`Goal: ${habit.goal} min`} size="small" />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Habit</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Habit Name"
            fullWidth
            value={newHabit.name}
            onChange={(e) => setNewHabit({...newHabit, name: e.target.value})}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={newHabit.description}
            onChange={(e) => setNewHabit({...newHabit, description: e.target.value})}
          />
          <TextField
            margin="dense"
            label="Goal (minutes)"
            type="number"
            fullWidth
            value={newHabit.goal}
            onChange={(e) => setNewHabit({...newHabit, goal: parseInt(e.target.value)})}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleAddHabit}>Add</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HabitTracker;