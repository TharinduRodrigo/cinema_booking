import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Stepper, 
  Step, 
  StepLabel,
  CircularProgress,
  Alert
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import BookingDetails from '../../components/booking/BookingDetails';
import SeatAllocation from '../../components/booking/SeatAllocation';
import { moviesAPI, bookingsAPI } from '../../api';

const steps = ['Select Time', 'Choose Seats', 'Confirm Booking'];

const Booking = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [movie, setMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingError, setBookingError] = useState(null);

  useEffect(() => {
    fetchMovie();
  }, [movieId]);

  // Check for authentication when component mounts
  useEffect(() => {
    if (!user) {
      navigate('/login', { 
        state: { from: { pathname: `/movies/${movieId}/booking` } }
      });
    }
  }, [user, movieId, navigate]);

  const fetchMovie = async () => {
    try {
      setLoading(true);
      const response = await moviesAPI.getMovie(movieId);
      setMovie(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch movie details. Please try again later.');
      console.error('Error fetching movie:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      // Submit booking
      handleBookingSubmit();
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleBookingSubmit = async () => {
    try {
      setBookingError(null);
      
      // Check if user is logged in
      if (!user || authLoading) {
        return; // ProtectedRoute will handle the redirect if needed
      }

      const bookingData = {
        movieId,
        showTimeId: selectedTime._id,
        seats: selectedSeats,
        totalPrice: selectedSeats.length * selectedTime.price
      };

      console.log('Submitting booking:', bookingData);
      
      const response = await bookingsAPI.createBooking(bookingData);
      console.log('Booking response:', response);
      
      navigate('/my-bookings');
    } catch (err) {
      console.error('Error creating booking:', err);
      
      if (err.response?.status === 401) {
        setBookingError('Your session has expired. Please log in again.');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setBookingError(err.message || 'Failed to create booking. Please try again.');
      }
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <BookingDetails
            movie={movie}
            onTimeSelect={(time) => setSelectedTime(time)}
          />
        );
      case 1:
        return (
          <SeatAllocation
            showTime={selectedTime}
            onSeatsSelected={(seats) => setSelectedSeats(seats)}
          />
        );
      case 2:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Booking Summary
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Movie:</strong> {movie?.title}</Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              <strong>Time:</strong> {selectedTime.time}
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Hall:</strong> {selectedTime.hall}</Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Selected Seats:</strong> {selectedSeats.join(', ')}</Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Number of Tickets:</strong> {selectedSeats.length}</Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Price per Ticket:</strong> Rs. {selectedTime.price.toFixed(2)}</Typography>
            <Typography variant="h6" sx={{ mt: 2 }}>Total Price: Rs. {(selectedSeats.length * selectedTime.price).toFixed(2)}</Typography>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button color="primary" onClick={() => navigate('/')}>
          Return to Home
        </Button>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Movie not found
        </Alert>
        <Button color="primary" onClick={() => navigate('/')}>
          Return to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Book Tickets
      </Typography>
      
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {bookingError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {bookingError}
        </Alert>
      )}

      {getStepContent(activeStep)}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          color="inherit"
          onClick={handleBack}
          sx={{ mr: 1 }}
          disabled={activeStep === 0}
        >
          Back
        </Button>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={
            (activeStep === 0 && !selectedTime) ||
            (activeStep === 1 && selectedSeats.length === 0)
          }
        >
          {activeStep === steps.length - 1 ? 'Confirm Booking' : 'Next'}
        </Button>
      </Box>
    </Container>
  );
};

export default Booking;