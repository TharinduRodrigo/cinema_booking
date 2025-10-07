import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
} from '@mui/material';
import BookingCard from '../../components/bookings/BookingCard';
import { bookingsAPI } from '../../api';
import { useAuth } from '../../context/AuthContext'; // Make sure this path is correct

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await bookingsAPI.getUserBookings();
        setBookings(response.data.map(booking => ({
          ...booking,
          status: new Date(booking.showTime.startTime) > new Date() ? 'upcoming' : 'completed'
        })));
        setError(null);
      } catch (err) {
        setError('Failed to fetch bookings. Please try again later.');
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();

    // In real app, use this:
    // const fetchBookings = async () => {
    //   try {
    //     const response = await axios.get('/api/bookings/my-bookings');
    //     setBookings(response.data);
    //   } catch (err) {
    //     setError('Failed to fetch bookings. Please try again later.');
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchBookings();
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

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const filterBookings = (status) => {
    if (status === 'all') return bookings;
    return bookings.filter(booking => booking.status === status);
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

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="booking status tabs"
        >
          <Tab label="All Bookings" />
          <Tab label="Upcoming" />
          <Tab label="Completed" />
        </Tabs>
      </Box>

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
            When you book a movie, it will appear here
          </Typography>
        </Box>
      ) : (
        filterBookings(tabValue === 0 ? 'all' : tabValue === 1 ? 'upcoming' : 'completed')
          .map(booking => (
            <BookingCard
              key={booking._id}
              booking={booking}
              onCancelBooking={handleCancelBooking}
            />
          ))
      )}
    </Container>
  );
};

export default MyBookings;