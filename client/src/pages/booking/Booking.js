import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Box, Stepper, Step, StepLabel } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import BookingDetails from '../../components/booking/BookingDetails';
import SeatAllocation from '../../components/booking/SeatAllocation';
import axios from 'axios';

const steps = ['Select Time', 'Choose Seats', 'Confirm Booking'];

const Booking = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [movie, setMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  useEffect(() => {
    // Fetch movie details based on movieId
    const moviesData = [
      {
        _id: '1',
        title: 'Oppenheimer',
        imageUrl: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg',
        synopsis: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
        price: 15.00
      },
      {
        _id: '2',
        title: 'Joker',
        imageUrl: 'https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg',
        synopsis: 'A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic villain.',
        price: 15.00
      },
      {
        _id: '3',
        title: 'Avatar',
        imageUrl: 'https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_.jpg',
        synopsis: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
        price: 15.00
      }
    ];

    // Find the movie that matches the movieId from the URL
    const foundMovie = moviesData.find(movie => movie._id === movieId);
    if (foundMovie) {
      setMovie(foundMovie);
    } else {
      // Handle movie not found - you might want to show an error message or redirect
      console.error('Movie not found');
    }

    // In the real app, we would fetch the movie using the movieId from the API:
    // const fetchMovie = async () => {
    //   try {
    //     const response = await axios.get(`/api/movies/${movieId}`);
    //     setMovie(response.data);
    //   } catch (error) {
    //     console.error('Error fetching movie:', error);
    //   }
    // };
    // fetchMovie();
  }, [movieId]);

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
      // Example booking submission - replace with your API endpoint
      await axios.post('/api/bookings', {
        movieId,
        showTime: selectedTime,
        seats: selectedSeats,
      });
      
      // Navigate to booking confirmation or my bookings page
      navigate('/my-bookings');
    } catch (error) {
      console.error('Error creating booking:', error);
      // Handle error (show error message to user)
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
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Time:</strong> {selectedTime}</Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Selected Seats:</strong> {selectedSeats.join(', ')}</Typography>
            <Typography variant="body1" sx={{ mb: 1 }}><strong>Number of Tickets:</strong> {selectedSeats.length}</Typography>
            <Typography variant="h6" sx={{ mt: 2 }}>Total Price: ${(selectedSeats.length * movie?.price).toFixed(2)}</Typography>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  if (!movie) {
    return <Typography>Loading...</Typography>;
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