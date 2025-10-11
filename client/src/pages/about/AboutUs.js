import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  IconButton,
  Link,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

const AboutUs = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          height: '300px',
          borderRadius: 2,
          overflow: 'hidden',
          mb: 6,
          bgcolor: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: 'linear-gradient(45deg, #171b55ff 30%, #9fa4c9ff 90%)',
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          sx={{
            color: 'white',
            textAlign: 'center',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          }}
        >
          Welcome to TicketNest
        </Typography>
      </Box>

      {/* Mission Statement */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom sx={{ 
          fontWeight: 'medium',
          fontStyle: 'italic',
          fontFamily: "'Playfair Display', serif",
          letterSpacing: '0.5px'
        }}>
          - Your cozy corner for movie magic -
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '800px', mx: 'auto' }}>
          At Ticket Nest, we make movie ticket booking quick, easy, and stress-free. Whether you're planning a fun weekend outing or a spontaneous movie night, our platform is built to help you find your favorite films, choose the perfect time slot, and reserve the best seats, all in just a few taps.
        </Typography>
      </Box>

      {/* Features Grid */}
      <Grid container spacing={4} sx={{ mb: 10 }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, height: '100%', textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom color="primary">
              Easy Booking
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Book your favorite movies in just a few clicks with our intuitive booking system.
              Choose your seats, select your showtime, and you're all set!
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, height: '100%', textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom color="primary">
              Latest Movies
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Stay up to date with the newest releases and blockbusters. 
              We bring you the best of cinema from around the world.
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, height: '100%', textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom color="primary">
              Premium Experience
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enjoy state-of-the-art facilities, comfortable seating, and 
              exceptional customer service for the perfect movie experience.
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Contact Information */}
      <Paper elevation={3} sx={{ p: 4, mb: 6 }}>
        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          Contact Us
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocationOnIcon color="primary" sx={{ mr: 2 }} />
              <Typography variant="body1">
                123 Cinema Street,<br />
                Colombo 07, Sri Lanka
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PhoneIcon color="primary" sx={{ mr: 2 }} />
              <Typography variant="body1">
                +94 11 234 5678
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <EmailIcon color="primary" sx={{ mr: 2 }} />
              <Link href="mailto:info@ticketnest.com" color="inherit" underline="hover">
                info@ticketnest.com
              </Link>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Social Media Links */}
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          Follow Us
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <IconButton
            href="https://facebook.com"
            target="_blank"
            color="primary"
            aria-label="facebook"
          >
            <FacebookIcon />
          </IconButton>
          <IconButton
            href="https://instagram.com"
            target="_blank"
            color="primary"
            aria-label="instagram"
          >
            <InstagramIcon />
          </IconButton>
          <IconButton
            href="https://twitter.com"
            target="_blank"
            color="primary"
            aria-label="twitter"
          >
            <TwitterIcon />
          </IconButton>
        </Box>
      </Box>
    </Container>
  );
};

export default AboutUs;