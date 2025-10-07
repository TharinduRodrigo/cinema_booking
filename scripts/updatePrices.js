const mongoose = require('mongoose');
const ShowTime = require('../models/ShowTime');

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/ticketnest', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const updatePrices = async () => {
  try {
    // Update all showtimes to have the new price
    const result = await ShowTime.updateMany(
      {},  // empty filter to match all documents
      { $set: { price: 790 } }  // set new price
    );

    console.log(`Updated ${result.modifiedCount} showtimes to new price.`);
    
    // Verify the update
    const showtimes = await ShowTime.find({});
    console.log('\nVerifying prices:');
    showtimes.forEach(showtime => {
      console.log(`Showtime ID: ${showtime._id}, New Price: Rs. ${showtime.price}`);
    });

  } catch (error) {
    console.error('Error updating prices:', error);
  } finally {
    mongoose.connection.close();
  }
};

updatePrices();