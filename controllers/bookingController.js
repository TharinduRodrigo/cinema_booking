const Booking = require('../models/Booking');
const ShowTime = require('../models/ShowTime');

// Get user's bookings
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.user.id })
      .populate({
        path: 'showTime',
        populate: { path: 'movie' }
      });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new booking
exports.createBooking = async (req, res) => {
  try {
    const { showTimeId, seats } = req.body;
    
    // Check if showtime exists
    const showTime = await ShowTime.findById(showTimeId);
    if (!showTime) {
      return res.status(404).json({ message: 'Show time not found' });
    }

    // Check if seats are available
    const unavailableSeats = showTime.availableSeats.filter(
      seat => seats.includes(seat.seatNumber) && seat.isBooked
    );

    if (unavailableSeats.length > 0) {
      return res.status(400).json({ 
        message: 'Some seats are already booked',
        seats: unavailableSeats.map(seat => seat.seatNumber)
      });
    }

    // Calculate total price
    const totalPrice = seats.length * showTime.price;

    // Create booking
    const booking = new Booking({
      user: req.user.user.id,
      showTime: showTimeId,
      seats,
      totalPrice
    });

    // Update seat status
    seats.forEach(seatNumber => {
      const seatIndex = showTime.availableSeats.findIndex(
        seat => seat.seatNumber === seatNumber
      );
      if (seatIndex !== -1) {
        showTime.availableSeats[seatIndex].isBooked = true;
      }
    });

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
    if (booking.user.toString() !== req.user.user.id) {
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

      // Free up old seats
      booking.seats.forEach(seatNumber => {
        const seatIndex = oldShowTime.availableSeats.findIndex(
          seat => seat.seatNumber === seatNumber
        );
        if (seatIndex !== -1) {
          oldShowTime.availableSeats[seatIndex].isBooked = false;
        }
      });

      // Check if new seats are available
      if (seats) {
        const unavailableSeats = newShowTime.availableSeats.filter(
          seat => seats.includes(seat.seatNumber) && seat.isBooked
        );

        if (unavailableSeats.length > 0) {
          return res.status(400).json({ 
            message: 'Some seats are already booked',
            seats: unavailableSeats.map(seat => seat.seatNumber)
          });
        }

        // Book new seats
        seats.forEach(seatNumber => {
          const seatIndex = newShowTime.availableSeats.findIndex(
            seat => seat.seatNumber === seatNumber
          );
          if (seatIndex !== -1) {
            newShowTime.availableSeats[seatIndex].isBooked = true;
          }
        });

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
    res.status(400).json({ message: error.message });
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
    if (booking.user.toString() !== req.user.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Free up seats
    const showTime = await ShowTime.findById(booking.showTime);
    if (showTime) {
      booking.seats.forEach(seatNumber => {
        const seatIndex = showTime.availableSeats.findIndex(
          seat => seat.seatNumber === seatNumber
        );
        if (seatIndex !== -1) {
          showTime.availableSeats[seatIndex].isBooked = false;
        }
      });
      await showTime.save();
    }

    await booking.deleteOne();
    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};