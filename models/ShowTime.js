const mongoose = require('mongoose');

const showTimeSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  startTime: {
    type: Date,
    required: true
  },
  availableSeats: [{
    seatNumber: String,
    isBooked: {
      type: Boolean,
      default: false
    }
  }],
  price: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('ShowTime', showTimeSchema);