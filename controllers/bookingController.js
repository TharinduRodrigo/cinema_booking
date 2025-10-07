const Booking = require('../models/Booking');
const ShowTime = require('../models/ShowTime');

// Get user's bookings
exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user?.user?.id || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in to view bookings' });
    }
    const bookings = await Booking.find({ user: userId })
      .populate({
        path: 'showTime',
        populate: { path: 'movie' }
      });
    res.json(bookings);
  } catch (error) {
    console.error('Error getting user bookings:', error);
    res.status(500).json({ message: error.message || 'Failed to fetch bookings' });
  }
};

// Create new booking
exports.createBooking = async (req, res) => {
  try {
    console.log('Creating booking with data:', req.body);
    const { showTimeId, seats, totalPrice } = req.body;
    
    const userId = req.user?.user?.id || req.user?.id;
    if (!userId) {
      console.log('User not authenticated:', req.user);
      return res.status(401).json({ message: 'Please log in to make a booking' });
    }

    // Check if showtime exists
    const showTime = await ShowTime.findById(showTimeId);
    console.log('Found showTime:', showTime);
    if (!showTime) {
      return res.status(404).json({ message: 'Show time not found' });
    }

    // Check if showtime is in the past
    if (new Date(showTime.startTime) < new Date()) {
      return res.status(400).json({ message: 'Cannot book for past show times' });
    }

    // Check if enough seats are available
    if (showTime.seatsAvailable < seats.length) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    // Check if seats are already booked
    const bookedSeats = seats.filter(seat => showTime.bookedSeats.includes(seat));
    if (bookedSeats.length > 0) {
      return res.status(400).json({ 
        message: 'Some seats are already booked',
        seats: bookedSeats
      });
    }

    // Verify total price
    const expectedTotal = seats.length * showTime.price;
    if (totalPrice !== expectedTotal) {
      return res.status(400).json({ message: 'Invalid total price' });
    }

    // Create booking
    const booking = new Booking({
      user: userId,
      showTime: showTimeId,
      seats,
      totalPrice
    });

    // Update showtime seats
    showTime.bookedSeats.push(...seats);
    showTime.seatsAvailable -= seats.length;
    await showTime.save();
    const newBooking = await booking.save();

    // Populate booking with showtime and movie details
    const populatedBooking = await Booking.findById(newBooking._id)
      .populate({
        path: 'showTime',
        populate: { path: 'movie' }
      });

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update booking
exports.updateBooking = async (req, res) => {
  try {
    const { showTimeId, seats } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Verify user owns this booking
    const userId = req.user?.user?.id || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in to update booking' });
    }
    if (booking.user.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // If changing showtime/seats
    if (showTimeId || seats) {
      const oldShowTime = await ShowTime.findById(booking.showTime);
      const newShowTime = showTimeId ? 
        await ShowTime.findById(showTimeId) : oldShowTime;

      if (showTimeId && !newShowTime) {
        return res.status(404).json({ message: 'New show time not found' });
      }

      // Remove old seats from bookedSeats
      oldShowTime.bookedSeats = oldShowTime.bookedSeats.filter(
        seat => !booking.seats.includes(seat)
      );
      oldShowTime.seatsAvailable += booking.seats.length;

      // Check if new seats are available
      if (seats) {
        if (newShowTime.seatsAvailable < seats.length) {
          return res.status(400).json({ message: 'Not enough seats available' });
        }

        // Check if any seats are already booked
        const bookedSeats = seats.filter(seat => newShowTime.bookedSeats.includes(seat));
        if (bookedSeats.length > 0) {
          return res.status(400).json({ 
            message: 'Some seats are already booked',
            seats: bookedSeats
          });
        }

        // Book new seats
        newShowTime.bookedSeats.push(...seats);
        newShowTime.seatsAvailable -= seats.length;

        booking.seats = seats;
        booking.totalPrice = seats.length * newShowTime.price;
      }

      if (showTimeId) {
        booking.showTime = showTimeId;
      }

      await oldShowTime.save();
      if (showTimeId) await newShowTime.save();
    }

    const updatedBooking = await booking.save();
    const populatedBooking = await Booking.findById(updatedBooking._id)
      .populate({
        path: 'showTime',
        populate: { path: 'movie' }
      });

    res.json(populatedBooking);
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(400).json({ message: error.message || 'Failed to update booking' });
  }
};

// Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Verify user owns this booking
    const userId = req.user?.user?.id || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in to delete booking' });
    }
    if (booking.user.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Free up seats
    const showTime = await ShowTime.findById(booking.showTime);
    if (showTime) {
      showTime.bookedSeats = showTime.bookedSeats.filter(
        seat => !booking.seats.includes(seat)
      );
      showTime.seatsAvailable += booking.seats.length;
      await showTime.save();
    }

    await booking.deleteOne();
    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({ message: error.message || 'Failed to delete booking' });
  }
};

// Find booking by seat
exports.findBookingBySeat = async (req, res) => {
  try {
    const { seatNumber } = req.params;
    
    const booking = await Booking.findOne({ seats: seatNumber })
      .populate('user')
      .populate({
        path: 'showTime',
        populate: { path: 'movie' }
      });

    if (!booking) {
      return res.status(404).json({ message: `No booking found for seat ${seatNumber}` });
    }

    res.json({
      seatNumber,
      userEmail: booking.user.email,
      movieTitle: booking.showTime.movie.title,
      showTime: booking.showTime.time,
      bookingDate: booking.createdAt,
      allSeatsInBooking: booking.seats
    });
  } catch (error) {
    console.error('Error finding booking:', error);
    res.status(500).json({ message: error.message || 'Failed to find booking information' });
  }
};