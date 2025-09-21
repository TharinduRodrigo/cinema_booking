const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  getAllMovies, 
  getMovieById, 
  createMovie, 
  updateMovie, 
  deleteMovie 
} = require('../controllers/movieController');

// Public routes
router.get('/', getAllMovies);
router.get('/:id', getMovieById);

// Admin routes - protected
router.post('/', auth, createMovie);
router.put('/:id', auth, updateMovie);
router.delete('/:id', auth, deleteMovie);

module.exports = router;