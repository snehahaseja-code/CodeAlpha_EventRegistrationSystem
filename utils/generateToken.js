const jwt = require('jsonwebtoken');

/**
 * Generate a signed JWT for a user.
 * The payload contains the user's id and role so that role-based
 * authorization can be performed without an extra DB lookup if desired.
 * Token expiry is configurable via JWT_EXPIRES_IN (default 7 days).
 */
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

module.exports = generateToken;
