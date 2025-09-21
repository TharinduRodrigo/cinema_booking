import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/booking/${movie._id}`);
  };

  return (
    <Card 
      sx={{ 
        maxWidth: 345,
        borderRadius: 2,
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'scale(1.02)',
        },
        boxShadow: 3
      }}
    >
      <CardActionArea onClick={handleClick}>
        <CardMedia
          component="img"
          height="500"
          image={movie.imageUrl}
          alt={movie.title}
          sx={{
            objectFit: 'cover'
          }}
        />
        <CardContent sx={{ bgcolor: 'white' }}>
          <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            {movie.title}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default MovieCard;