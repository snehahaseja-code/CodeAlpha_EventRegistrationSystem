const express = require('express');
const router = express.Router();

const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');
const {
  validate,
  createEventRules,
  updateEventRules,
  objectIdParamRule,
} = require('../middleware/validators');

// Public routes
router.get('/', getEvents);
router.get('/:id', objectIdParamRule, validate, getEventById);

// Admin-only routes (protect → authenticate, authorize('admin') → RBAC)
router.post('/', protect, authorize('admin'), createEventRules, validate, createEvent);
router.put(
  '/:id',
  protect,
  authorize('admin'),
  objectIdParamRule,
  updateEventRules,
  validate,
  updateEvent
);
router.delete(
  '/:id',
  protect,
  authorize('admin'),
  objectIdParamRule,
  validate,
  deleteEvent
);

module.exports = router;
