const { body, param, validationResult } = require('express-validator');

/**
 * validate
 * --------
 * Runs after the express-validator rules. If any rule failed,
 * responds with 400 Bad Request and a clean list of messages.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

/* ---------- Auth validation rules ---------- */

const registerRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginRules = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

/* ---------- Event validation rules ---------- */

const createEventRules = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Date must be a valid date (YYYY-MM-DD)'),
  body('time').trim().notEmpty().withMessage('Time is required'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('capacity')
    .notEmpty()
    .withMessage('Capacity is required')
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive integer'),
];

// For updates all fields are optional, but must be valid when provided
const updateEventRules = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Description cannot be empty'),
  body('date').optional().isISO8601().withMessage('Date must be a valid date'),
  body('time').optional().trim().notEmpty().withMessage('Time cannot be empty'),
  body('location')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Location cannot be empty'),
  body('capacity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive integer'),
];

/* ---------- Registration validation rules ---------- */

const createRegistrationRules = [
  body('eventId')
    .notEmpty()
    .withMessage('eventId is required')
    .isMongoId()
    .withMessage('eventId must be a valid MongoDB ObjectId'),
];

/* ---------- Shared param rules ---------- */

// Validates :id URL parameter is a valid MongoDB ObjectId
const objectIdParamRule = [
  param('id').isMongoId().withMessage('Invalid ID format (must be a valid MongoDB ObjectId)'),
];

module.exports = {
  validate,
  registerRules,
  loginRules,
  createEventRules,
  updateEventRules,
  createRegistrationRules,
  objectIdParamRule,
};
