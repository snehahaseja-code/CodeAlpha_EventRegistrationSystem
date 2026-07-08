const express = require('express');
const router = express.Router();

const {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
} = require('../controllers/registrationController');
const { protect } = require('../middleware/auth');
const {
  validate,
  createRegistrationRules,
  objectIdParamRule,
} = require('../middleware/validators');

// All registration routes require authentication
router.use(protect);

// @route  POST /api/registrations
router.post('/', createRegistrationRules, validate, createRegistration);

// @route  GET /api/registrations/my
router.get('/my', getMyRegistrations);

// @route  DELETE /api/registrations/:id
router.delete('/:id', objectIdParamRule, validate, cancelRegistration);

module.exports = router;
