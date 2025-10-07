import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EventIcon from '@mui/icons-material/Event';
import ChairIcon from '@mui/icons-material/Chair';
import { useState } from 'react';

const BookingCard = ({ booking, onCancelBooking }) => {
  const [openDialog, setOpenDialog] = useState(false);

  const handleCancel = () => {
    setOpenDialog(true);
  };

  const handleConfirmCancel = () => {
    onCancelBooking(booking._id);
    setOpenDialog(false);
  };

  return (
    <>
      <Card
        sx={{
          mb: 2,
          position: 'relative',
          '&:hover': {
            boxShadow: 6,
          },
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Box
              component="img"
              sx={{
                width: 120,
                height: 180,
                borderRadius: 1,
                objectFit: 'cover',
              }}
              src={booking.showTime.movie.imageUrl}
              alt={booking.showTime.movie.title}
            />
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Typography variant="h6" gutterBottom>
                  {booking.showTime.movie.title}
                </Typography>
                <IconButton 
                  color="error" 
                  onClick={handleCancel}
                  sx={{ 
                    '&:hover': {
                      backgroundColor: 'error.light',
                      color: 'white',
                    }
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <EventIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">
                  {booking.showTime.time}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ChairIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">
                  Seats: {booking.seats.join(', ')}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Chip
                  label={`Rs. ${booking.totalPrice.toFixed(2)}`}
                  color="primary"
                  variant="outlined"
                />
                <Typography variant="caption" color="text.secondary">
                  Booking Ref: {booking.bookingRef || booking._id}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
      >
        <DialogTitle>Cancel Booking</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to cancel your booking for {booking.showTime.movie.title}?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>No, Keep Booking</Button>
          <Button onClick={handleConfirmCancel} color="error" variant="contained">
            Yes, Cancel Booking
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BookingCard;