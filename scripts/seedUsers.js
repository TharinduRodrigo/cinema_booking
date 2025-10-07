const User = require('../models/User');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const users = [
  {
    username: 'testuser',
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
  }
];

const seedUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Hash passwords and create users
    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10)
      }))
    );

    // Insert new users
    const createdUsers = await User.insertMany(hashedUsers);
    console.log('Added users:', createdUsers);

    console.log('Database seeding completed successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the seeding function
seedUsers();