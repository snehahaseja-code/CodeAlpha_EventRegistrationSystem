const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const {
  validate,
  registerRules,
  loginRules,
} = require('../middleware/validators');

// @route  POST /api/auth/register
router.post('/register', registerRules, validate, registerUser);

// @route  POST /api/auth/login
router.post('/login', loginRules, validate, loginUser);

// @route  GET /api/auth/me (bonus: current user profile)
router.get('/me', protect, getMe);

module.exports = router;
