import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1a1a2e' }}>
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: 'none',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          🎬 TicketNest
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/booking">
            Booking
          </Button>
          <Button color="inherit" component={Link} to="/my-bookings">
            My Bookings
          </Button>
          <Button color="inherit" component={Link} to="/about">
            About Us
          </Button>
          {user ? (
            <Button 
              variant="outlined" 
              color="inherit" 
              onClick={handleLogout}
              sx={{ ml: 2 }}
            >
              Logout
            </Button>
          ) : (
            <Button 
              variant="outlined" 
              color="inherit" 
              component={Link} 
              to="/login"
              sx={{ ml: 2 }}
            >
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;