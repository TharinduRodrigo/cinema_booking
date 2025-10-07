const mongoose = require('mongoose');
const Movie = require('../models/Movie');
const ShowTime = require('../models/ShowTime');
require('dotenv').config();

const generateShowTimes = async (movieId) => {
  const showTimes = [];
  const hall = 'Main Hall';  // Just one simple hall
  const basePrice = 790;

  // Just two fixed show times per movie
  showTimes.push(
    {
      movie: movieId,
      time: '2:30 PM',
      hall: hall,
      price: basePrice,
      seatsAvailable: 80,
      totalSeats: 80,
      bookedSeats: []
    },
    {
      movie: movieId,
      time: '6:00 PM',
      hall: hall,
      price: basePrice,
      seatsAvailable: 80,
      totalSeats: 80,
      bookedSeats: []
    }
  );

  return showTimes;
};

const seedShowTimes = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing show times
    await ShowTime.deleteMany({});
    console.log('Cleared existing show times');

    // Get all movies
    const movies = await Movie.find();

    // Generate and insert show times for each movie
    for (const movie of movies) {
      const showTimes = await generateShowTimes(movie._id);
      const createdShowTimes = await ShowTime.insertMany(showTimes);
      
      // Update movie with show time references
      movie.showTimes = createdShowTimes.map(st => st._id);
      await movie.save();
    }

    console.log('Show times seeded successfully');
  } catch (error) {
    console.error('Error seeding show times:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the seeding function
seedShowTimes();