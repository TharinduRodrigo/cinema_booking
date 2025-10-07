const mongoose = require('mongoose');

const showTimeSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  time: {
    type: String,
    required: true,
    enum: ['2:30 PM', '6:00 PM']
  },
  hall: {
    type: String,
    default: 'Main Hall'
  },
  seatsAvailable: {
    type: Number,
    default: 80
  },
  totalSeats: {
    type: Number,
    default: 80
  },
  bookedSeats: [{
    type: String
  }],
  price: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('ShowTime', showTimeSchema);