const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new book
router.post('/', async (req, res) => {
  const book = new Book({
    title: req.body.title,
    author: req.body.author,
    genre: req.body.genre,
    status: req.body.status,
    startDate: req.body.startDate,
    pages: req.body.pages,
    notes: req.body.notes
  });

  try {
    const newBook = await book.save();
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update book progress
router.patch('/:id/progress', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    book.currentPage = req.body.currentPage;
    if (req.body.currentPage === book.pages) {
      book.status = 'completed';
      book.completionDate = new Date();
    }
    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update book rating
router.patch('/:id/rating', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    book.rating = req.body.rating;
    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a book
router.delete('/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;