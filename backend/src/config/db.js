// src/config/db.js (or config/db.js depending on your structure)
const mongoose = require('mongoose');

const connectDB = async (mongoUri) => {
  try {
    // Try to connect to MongoDB
    await mongoose.connect(mongoUri, {
      // Use new URL parser and unified topology
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    throw error; // Re-throw to be handled in server.js
  }
};

module.exports = { connectDB };
