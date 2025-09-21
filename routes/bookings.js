const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getUserBookings,
  createBooking,
  updateBooking,
  deleteBooking
} = require('../controllers/bookingController');

// All routes are protected
router.use(auth);

router.get('/my-bookings', getUserBookings);
router.post('/', createBooking);
router.put('/:id', updateBooking);
router.delete('/:id', deleteBooking);

module.exports = router;