const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/saferoute';

  mongoose.connection.on('error', (err) => {
    // Suppress unhandled error crashes when MongoDB is not running locally
  });

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 2000,
    });
    isConnected = true;
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.warn(`[Database] Local MongoDB connection skipped/failed: ${err.message}`);
    console.log('[Database] Operating in In-Memory Demo Fallback Mode for smooth experience.');
  }
};

module.exports = connectDB;
