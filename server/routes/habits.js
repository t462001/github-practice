const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');

// Get all habits
router.get('/', async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new habit
router.post('/', async (req, res) => {
  const habit = new Habit({
    name: req.body.name,
    description: req.body.description,
    frequency: req.body.frequency,
    goal: req.body.goal,
  });

  try {
    const newHabit = await habit.save();
    res.status(201).json(newHabit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a habit
router.patch('/:id', async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);
        if(req.body.name != null) {
            habit.name = req.body.name;
        }
        if(req.body.description != null) {
            habit.description = req.body.description;
        }
        if(req.body.frequency != null) {
            habit.frequency = req.body.frequency;
        }
        if(req.body.goal != null) {
            habit.goal = req.body.goal;
        }
        const updatedHabit = await habit.save();
        res.json(updatedHabit);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update habit progress
router.post('/:id/progress', async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    const progress = {
        date: req.body.date || new Date(),
        completed: req.body.completed,
        notes: req.body.notes
    };
    habit.progress.push(progress);
    const updatedHabit = await habit.save();
    res.json(updatedHabit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a habit
router.delete('/:id', async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ message: 'Habit deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;