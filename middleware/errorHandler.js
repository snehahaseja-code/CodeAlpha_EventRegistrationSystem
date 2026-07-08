/**
 * Global error handling middleware.
 * Catches all errors passed via next(err) or thrown inside asyncHandler
 * and converts them into consistent JSON responses with proper status codes.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose bad ObjectId (e.g. malformed id in URL)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // Mongoose duplicate key error (e.g. duplicate email or duplicate registration)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {}).join(', ');
    message = `Duplicate value entered for field(s): ${field}`;
  }

  // Mongoose validation error (schema-level validation)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  // JWT specific errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired, please login again';
  }

  // Log full error stack in development for debugging
  if (process.env.NODE_ENV !== 'production') {
    console.error('🔴 Error:', err.stack);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

/**
 * 404 handler for unknown routes.
 * Mounted after all valid routes in server.js.
 */
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

module.exports = { errorHandler, notFound };
