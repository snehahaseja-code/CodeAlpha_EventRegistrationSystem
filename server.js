// Load environment variables FIRST, before anything else uses them
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const seedAdmin = require('./utils/seedAdmin');
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Route files
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');

const app = express();

/* ---------- Global middleware ---------- */
app.use(cors());                          // Enable CORS for frontend clients
app.use(express.json());                  // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

/* ---------- Health check ---------- */
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Event Registration System API is running 🚀',
    docs: {
      auth: '/api/auth',
      events: '/api/events',
      registrations: '/api/registrations',
    },
  });
});

/* ---------- API routes ---------- */
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);

/* ---------- 404 + global error handler (must be last) ---------- */
app.use(notFound);
app.use(errorHandler);

/* ---------- Start server ---------- */
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();     // Connect to MongoDB Atlas
  await seedAdmin();     // Create default admin if none exists

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();

// Gracefully handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`);
  process.exit(1);
});
