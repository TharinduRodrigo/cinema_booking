const mongoose = require('mongoose');

const generateBookingReference = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `BK-${year}${month}${day}-${random}`;
};

const bookingSchema = new mongoose.Schema({
  bookingRef: {
    type: String,
    unique: true,
    default: generateBookingReference
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  showTime: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ShowTime',
    required: true
  },
  seats: [{
    type: String,
    required: true
  }],
  totalPrice: {
    type: Number,
    required: true
  },
  bookingDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed'
  }
});

module.exports = mongoose.model('Booking', bookingSchema);