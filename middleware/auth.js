const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ErrorResponse = require('../utils/ErrorResponse');
const asyncHandler = require('./asyncHandler');

/**
 * protect
 * -------
 * JWT authentication middleware.
 * 1. Reads the token from the "Authorization: Bearer <token>" header.
 * 2. Verifies the token signature and expiry.
 * 3. Loads the user from the DB and attaches it to req.user.
 * Any failure results in a 401 Unauthorized response.
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new ErrorResponse('Not authorized, no token provided', 401);
  }

  try {
    // Verify token signature & expiry
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the current user (without password) to the request object
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      throw new ErrorResponse('User belonging to this token no longer exists', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof ErrorResponse) throw error;
    throw new ErrorResponse('Not authorized, token is invalid or expired', 401);
  }
});

/**
 * authorize(...roles)
 * -------------------
 * Role-based authorization middleware factory.
 * Must be used AFTER protect, e.g.:
 *   router.post('/', protect, authorize('admin'), createEvent)
 * Returns 403 Forbidden when the user's role is not allowed.
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `Role '${req.user ? req.user.role : 'unknown'}' is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};

module.exports = { protect, authorize };
