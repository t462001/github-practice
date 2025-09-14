const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  genre: String,
  status: {
    type: String,
    enum: ['to-read', 'reading', 'completed'],
    default: 'to-read'
  },
  startDate: Date,
  completionDate: Date,
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  notes: String,
  pages: Number,
  currentPage: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Book', bookSchema);