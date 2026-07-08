const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas using Mongoose.
 * The connection string is read from the MONGO_URI environment variable.
 * If the connection fails, the process exits so the error is visible immediately.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
