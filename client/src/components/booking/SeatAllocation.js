import React, { useState } from 'react';
import { Box, Button, Typography, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const SeatButton = styled(Button)(({ theme, selected, booked }) => ({
  minWidth: '40px',
  height: '40px',
  margin: theme.spacing(0.5),
  backgroundColor: booked 
    ? theme.palette.grey[300]
    : selected 
      ? theme.palette.primary.main 
      : theme.palette.background.paper,
  color: booked
    ? theme.palette.text.disabled
    : selected
      ? theme.palette.primary.contrastText
      : theme.palette.text.primary,
  '&:hover': {
    backgroundColor: booked
      ? theme.palette.grey[300]
      : selected
        ? theme.palette.primary.dark
        : theme.palette.action.hover,
  },
  '&.Mui-disabled': {
    backgroundColor: theme.palette.grey[300],
    color: theme.palette.text.disabled,
  },
}));

const Screen = styled(Paper)(({ theme }) => ({
  width: '60%',
  height: '30px',
  backgroundColor: theme.palette.grey[300],
  margin: '20px auto',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const SeatAllocation = ({ showTime, onSeatsSelected, initialSeats = [] }) => {
  const [selectedSeats, setSelectedSeats] = useState(initialSeats);
  
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 8;
  // Filter out the initialSeats from bookedSeats to allow reselecting current seats
  const bookedSeats = (showTime?.bookedSeats || []).filter(seat => !initialSeats.includes(seat));

  const handleSeatClick = (seatId) => {
    if (bookedSeats.includes(seatId)) return;

    setSelectedSeats((prev) => {
      const newSelection = prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId];
      
      onSeatsSelected(newSelection);
      return newSelection;
    });
  };

  const isSeatBooked = (seatId) => bookedSeats.includes(seatId);
  const isSeatSelected = (seatId) => selectedSeats.includes(seatId);

  return (
    <Box sx={{ textAlign: 'center', mt: 4 }}>
      <Screen>
        <Typography variant="body2" color="text.secondary">
          SCREEN
        </Typography>
      </Screen>

      <Box sx={{ mt: 4 }}>
        {rows.map((row) => (
          <Box key={row} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Typography
              sx={{ width: '30px', lineHeight: '40px', textAlign: 'right', mr: 1 }}
            >
              {row}
            </Typography>
            {[...Array(seatsPerRow)].map((_, index) => {
              const seatId = `${row}${index + 1}`;
              return (
                <SeatButton
                  key={seatId}
                  onClick={() => handleSeatClick(seatId)}
                  selected={isSeatSelected(seatId)}
                  booked={isSeatBooked(seatId)}
                  disabled={isSeatBooked(seatId)}
                >
                  {index + 1}
                </SeatButton>
              );
            })}
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SeatButton size="small" />
          <Typography>Available</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SeatButton size="small" selected />
          <Typography>Selected</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SeatButton size="small" booked disabled />
          <Typography>Booked</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SeatAllocation;