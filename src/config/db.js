const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.DATABASE_URI;
    if (!uri) {
      throw new Error('DATABASE_URI is not defined in .env');
    }

    // Modern Mongoose (v7+): no need for useNewUrlParser or useUnifiedTopology
    await mongoose.connect(uri);

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
