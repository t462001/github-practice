const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  title: String,
  content: {
    type: String,
    required: true
  },
  mood: {
    type: String,
    enum: ['great', 'good', 'neutral', 'bad', 'terrible'],
    required: true
  },
  gratitude: [String],
  goals: [{
    description: String,
    completed: {
      type: Boolean,
      default: false
    }
  }],
  activities: [{
    type: String,
    description: String
  }],
  tags: [String],
  isPrivate: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
journalSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Journal', journalSchema);