const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  synopsis: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  showTimes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ShowTime'
  }]
});

module.exports = mongoose.model('Movie', movieSchema);