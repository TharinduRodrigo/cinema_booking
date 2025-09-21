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
import axios from 'axios';
import { useAuth } from '../../context/AuthContext'; // Make sure this path is correct

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const { user } = useAuth();

  // For demo purposes - replace with actual API call
  const demoBookings = [
    {
      _id: '1',
      movie: {
        title: 'Oppenheimer',
        imageUrl: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg',
        price: 15.00
      },
      showDate: '2025-09-20',
      showTime: '7:00 PM',
      seats: ['A1', 'A2'],
      status: 'upcoming'
    },
    {
      _id: '2',
      movie: {
        title: 'Avatar',
        imageUrl: 'https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_.jpg',
        price: 15.00
      },
      showDate: '2025-09-15',
      showTime: '4:00 PM',
      seats: ['C4', 'C5', 'C6'],
      status: 'completed'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setBookings(demoBookings);
      setLoading(false);
    }, 1000);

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
      // In real app, make API call:
      // await axios.delete(`/api/bookings/${bookingId}`);
      
      // Update local state
      setBookings(bookings.filter(booking => booking._id !== bookingId));
    } catch (err) {
      setError('Failed to cancel booking. Please try again later.');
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