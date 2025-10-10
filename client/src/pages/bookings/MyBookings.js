import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import BookingCard from '../../components/bookings/BookingCard';
import { bookingsAPI } from '../../api';
import { useAuth } from '../../context/AuthContext'; // Make sure this path is correct

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await bookingsAPI.getUserBookings();
        setBookings(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch bookings. Please try again later.');
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();

  }, []);

  const handleCancelBooking = async (bookingId) => {
    try {
      await bookingsAPI.cancelBooking(bookingId);
      // Update local state after successful cancellation
      setBookings(bookings.filter(booking => booking._id !== bookingId));
      setError(null);
    } catch (err) {
      setError('Failed to cancel booking. Please try again later.');
      console.error('Error canceling booking:', err);
    }
  };

  const handleUpdateBooking = async (bookingId, updateData) => {
    try {
      console.log('Sending update request with data:', { bookingId, updateData });
      const response = await bookingsAPI.updateBooking(bookingId, updateData);
      console.log('Update response:', response);
      // Update the booking in the local state
      setBookings(bookings.map(booking => 
        booking._id === bookingId ? { ...booking, ...response.data } : booking
      ));
      setError(null);
    } catch (err) {
      console.error('Full error details:', err);
      setError(err.data?.message || 'Failed to update booking. Please try again later.');
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Bookings
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {bookings.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center',
            py: 4,
            backgroundColor: 'grey.100',
            borderRadius: 1,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No bookings found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Book a movie now and your tickets will appear here
          </Typography>
        </Box>
      ) : (
        bookings.map(booking => (
            <BookingCard
              key={booking._id}
              booking={booking}
              onCancelBooking={handleCancelBooking}
              onUpdateBooking={handleUpdateBooking}
            />
          ))
      )}
    </Container>
  );
};

export default MyBookings;