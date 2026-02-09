const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { protect, admin } = require('../middleware/authMiddleware');

// Kushdo mund t'i shohë (Public)
router.get('/', bookController.getBooks);

// Vetëm Admini mund të bëjë ndryshime (Protected & Admin Only)
router.post('/', protect, admin, bookController.createBook);
router.put('/:id', protect, admin, bookController.updateBook);
router.delete('/:id', protect, admin, bookController.deleteBook);

module.exports = router;