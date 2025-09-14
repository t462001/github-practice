const express = require('express');
const router = express.Router();
const Journal = require('../models/Journal');

// Get all journal entries
router.get('/', async (req, res) => {
  try {
    const entries = await Journal.find().sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get journal entries by date range
router.get('/range', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const entries = await Journal.find({
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    }).sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get mood statistics
router.get('/mood-stats', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const entries = await Journal.find({
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    });

    const moodStats = entries.reduce((acc, entry) => {
      acc[entry.mood] = (acc[entry.mood] || 0) + 1;
      return acc;
    }, {});

    res.json(moodStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new journal entry
router.post('/', async (req, res) => {
  const entry = new Journal({
    date: req.body.date || new Date(),
    title: req.body.title,
    content: req.body.content,
    mood: req.body.mood,
    gratitude: req.body.gratitude,
    goals: req.body.goals,
    activities: req.body.activities,
    tags: req.body.tags,
    isPrivate: req.body.isPrivate
  });

  try {
    const newEntry = await entry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a journal entry
router.patch('/:id', async (req, res) => {
  try {
    const entry = await Journal.findById(req.params.id);
    Object.keys(req.body).forEach(key => {
      entry[key] = req.body[key];
    });
    const updatedEntry = await entry.save();
    res.json(updatedEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a journal entry
router.delete('/:id', async (req, res) => {
  try {
    await Journal.findByIdAndDelete(req.params.id);
    res.json({ message: 'Journal entry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;