const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 2000,
      socketTimeoutMS: 45000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    return conn;
  } catch (error) {
    console.log(`⚠️  Could not connect to external MongoDB (${error.message}). Starting in-memory database...`);
    
    // Lazy import MongoMemoryServer and seedDatabase
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const { seedDatabase } = require('../seeds/seedData');
    
    try {
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      
      const conn = await mongoose.connect(mongoUri);
      console.log(`✅ In-Memory MongoDB Started & Connected: ${conn.connection.host}`);
      
      console.log('🔄 Seeding in-memory database...');
      await seedDatabase();
      console.log('✅ In-memory database seeded successfully!');
      
      return conn;
    } catch (memError) {
      console.error(`❌ Failed to start in-memory database: ${memError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
