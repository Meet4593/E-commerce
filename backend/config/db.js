const mongoose = require('mongoose');

let retryCount = 0;
const MAX_RETRIES = 5;
const RETRY_DELAY = 5000;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    retryCount = 0;

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
      retryConnect();
    });

    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    retryConnect();
  }
};

const retryConnect = () => {
  if (retryCount < MAX_RETRIES) {
    retryCount++;
    console.log(`🔄 Retrying MongoDB connection (${retryCount}/${MAX_RETRIES}) in ${RETRY_DELAY / 1000}s...`);
    setTimeout(connectDB, RETRY_DELAY);
  } else {
    console.error('❌ Max MongoDB connection retries reached. Exiting...');
    process.exit(1);
  }
};

module.exports = connectDB;
