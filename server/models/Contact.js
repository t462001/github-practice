const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: String,
  phone: String,
  category: {
    type: String,
    enum: ['family', 'friend', 'work', 'other'],
    default: 'other'
  },
  birthday: Date,
  lastContact: Date,
  nextContactDue: Date,
  contactFrequency: {
    type: String,
    enum: ['weekly', 'monthly', 'quarterly', 'yearly'],
    default: 'monthly'
  },
  notes: String,
  interactions: [{
    date: {
      type: Date,
      required: true
    },
    type: {
      type: String,
      enum: ['call', 'meeting', 'email', 'social', 'other'],
      required: true
    },
    notes: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Contact', contactSchema);