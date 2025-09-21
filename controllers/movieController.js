const Movie = require('../models/Movie');

// Get all movies
exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find().populate('showTimes');
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single movie
exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).populate('showTimes');
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new movie (Admin only)
exports.createMovie = async (req, res) => {
  try {
    const { title, synopsis, imageUrl, duration } = req.body;
    const movie = new Movie({
      title,
      synopsis,
      imageUrl,
      duration
    });
    const newMovie = await movie.save();
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update movie (Admin only)
exports.updateMovie = async (req, res) => {
  try {
    const { title, synopsis, imageUrl, duration } = req.body;
    const movie = await Movie.findById(req.params.id);
    
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    if (title) movie.title = title;
    if (synopsis) movie.synopsis = synopsis;
    if (imageUrl) movie.imageUrl = imageUrl;
    if (duration) movie.duration = duration;

    const updatedMovie = await movie.save();
    res.json(updatedMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete movie (Admin only)
exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    await movie.deleteOne();
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};