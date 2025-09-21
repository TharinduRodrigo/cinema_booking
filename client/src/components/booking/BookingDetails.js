import React, { useState } from 'react';
import { Card, CardContent, Typography, Grid, Button, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const TimeSlotButton = styled(Button)(({ theme, selected }) => ({
  margin: theme.spacing(1),
  backgroundColor: selected ? theme.palette.primary.main : theme.palette.background.paper,
  color: selected ? theme.palette.primary.contrastText : theme.palette.text.primary,
  '&:hover': {
    backgroundColor: selected ? theme.palette.primary.dark : theme.palette.action.hover,
  },
}));

const BookingDetails = ({ movie, onTimeSelect }) => {
  const [selectedTime, setSelectedTime] = useState(null);

  // Example time slots - in real app, these would come from the backend
  const timeSlots = ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'];

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    onTimeSelect(time);
  };

  return (
    <Card sx={{ maxWidth: '100%', mb: 4 }}>
      <CardContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <img
              src={movie?.imageUrl || 'placeholder.jpg'}
              alt={movie?.title}
              style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" gutterBottom>
              {movie?.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {movie?.synopsis}
            </Typography>
            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Select Time Slot
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {timeSlots.map((time) => (
                <TimeSlotButton
                  key={time}
                  variant="contained"
                  selected={selectedTime === time}
                  onClick={() => handleTimeSelect(time)}
                >
                  {time}
                </TimeSlotButton>
              ))}
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default BookingDetails;