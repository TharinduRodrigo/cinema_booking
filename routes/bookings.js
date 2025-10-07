const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getUserBookings,
  createBooking,
  updateBooking,
  deleteBooking,
  findBookingBySeat
} = require('../controllers/bookingController');

// Public route
router.get('/find-by-seat/:seatNumber', findBookingBySeat);

// Protected routes
router.use(auth);
router.get('/my-bookings', getUserBookings);
router.post('/', createBooking);
router.put('/:id', updateBooking);
router.delete('/:id', deleteBooking);

module.exports = router;