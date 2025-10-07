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
import EditIcon from '@mui/icons-material/Edit';
import EventIcon from '@mui/icons-material/Event';
import ChairIcon from '@mui/icons-material/Chair';
import { useState } from 'react';
import SeatAllocation from '../booking/SeatAllocation';

const BookingCard = ({ booking, onCancelBooking, onUpdateBooking }) => {
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleCancel = () => {
    setOpenCancelDialog(true);
  };

  const handleUpdate = () => {
    // Make sure we're working with an array of seats
    const currentSeats = Array.isArray(booking.seats) ? booking.seats : [];
    console.log('Initializing seats for update:', currentSeats);
    setSelectedSeats(currentSeats);
    setOpenUpdateDialog(true);
  };

  const handleConfirmCancel = () => {
    onCancelBooking(booking._id);
    setOpenCancelDialog(false);
  };

  const handleConfirmUpdate = () => {
    // Only proceed if seats have actually changed
    if (selectedSeats.length === 0) {
      console.error('No seats selected');
      return;
    }

    console.log('Selected seats:', selectedSeats);
    console.log('Booking showTime:', booking.showTime);
    const updateData = {
      showTimeId: booking.showTime._id,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * booking.showTime.price
    };
    console.log('Sending update data:', updateData);
    onUpdateBooking(booking._id, updateData);
    setOpenUpdateDialog(false);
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
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton 
                    color="primary"
                    onClick={handleUpdate}
                    sx={{ 
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'white',
                      }
                    }}
                  >
                    <EditIcon />
                  </IconButton>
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
        open={openCancelDialog}
        onClose={() => setOpenCancelDialog(false)}
      >
        <DialogTitle>Cancel Booking</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to cancel your booking for {booking.showTime.movie.title}?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCancelDialog(false)}>No, Keep Booking</Button>
          <Button onClick={handleConfirmCancel} color="error" variant="contained">
            Yes, Cancel Booking
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openUpdateDialog}
        onClose={() => setOpenUpdateDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Update Booking</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Current Seats: {booking.seats.join(', ')}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Select new seats for your booking
          </Typography>
          <Box sx={{ mt: 2 }}>
            <SeatAllocation
              showTime={booking.showTime}
              onSeatsSelected={setSelectedSeats}
              initialSeats={booking.seats}
            />
          </Box>
          <Typography sx={{ mt: 2 }}>
            New Total: Rs. {(selectedSeats.length * booking.showTime.price).toFixed(2)}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenUpdateDialog(false)}>Cancel</Button>
          <Button onClick={handleConfirmUpdate} color="primary" variant="contained">
            Update Booking
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BookingCard;