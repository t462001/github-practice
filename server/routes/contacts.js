const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Get all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new contact
router.post('/', async (req, res) => {
  const contact = new Contact({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    category: req.body.category,
    birthday: req.body.birthday,
    contactFrequency: req.body.contactFrequency,
    notes: req.body.notes
  });

  try {
    const newContact = await contact.save();
    res.status(201).json(newContact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Add an interaction
router.post('/:id/interactions', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    contact.interactions.push({
      date: req.body.date || new Date(),
      type: req.body.type,
      notes: req.body.notes
    });
    contact.lastContact = req.body.date || new Date();
    
    // Calculate next contact due date based on frequency
    const nextContactDate = new Date(contact.lastContact);
    switch(contact.contactFrequency) {
      case 'weekly':
        nextContactDate.setDate(nextContactDate.getDate() + 7);
        break;
      case 'monthly':
        nextContactDate.setMonth(nextContactDate.getMonth() + 1);
        break;
      case 'quarterly':
        nextContactDate.setMonth(nextContactDate.getMonth() + 3);
        break;
      case 'yearly':
        nextContactDate.setFullYear(nextContactDate.getFullYear() + 1);
        break;
    }
    contact.nextContactDue = nextContactDate;

    const updatedContact = await contact.save();
    res.json(updatedContact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a contact
router.patch('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    Object.keys(req.body).forEach(key => {
      if (key !== 'interactions') {
        contact[key] = req.body[key];
      }
    });
    const updatedContact = await contact.save();
    res.json(updatedContact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a contact
router.delete('/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contact deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;