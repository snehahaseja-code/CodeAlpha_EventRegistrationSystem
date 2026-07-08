const Registration = require('../models/Registration');
const Event = require('../models/Event');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Register the logged-in user for an event
 * @route   POST /api/registrations
 * @access  Private
 * @body    { "eventId": "<event ObjectId>" }
 */
const createRegistration = asyncHandler(async (req, res) => {
  const { eventId } = req.body;
  const userId = req.user._id;

  // 1. Make sure the event exists
  const event = await Event.findById(eventId);
  if (!event) {
    throw new ErrorResponse('Event not found', 404);
  }

  // 2. Prevent registering for past events
  if (new Date(event.date) < new Date().setHours(0, 0, 0, 0)) {
    throw new ErrorResponse('Cannot register for a past event', 400);
  }

  // 3. Prevent duplicate registration (application-level check;
  //    the unique compound index is a second safety net at DB level)
  const existing = await Registration.findOne({ user: userId, event: eventId });
  if (existing) {
    if (existing.status === 'confirmed') {
      throw new ErrorResponse('You are already registered for this event', 400);
    }
    // Previously cancelled → re-activate the registration
    const confirmedCount = await Registration.countDocuments({
      event: eventId,
      status: 'confirmed',
    });
    if (confirmedCount >= event.capacity) {
      throw new ErrorResponse('Event is full. Registration closed.', 400);
    }
    existing.status = 'confirmed';
    existing.registrationDate = new Date();
    await existing.save();

    return res.status(200).json({
      success: true,
      message: 'Registration re-confirmed successfully',
      data: existing,
    });
  }

  // 4. Enforce event capacity
  const confirmedCount = await Registration.countDocuments({
    event: eventId,
    status: 'confirmed',
  });
  if (confirmedCount >= event.capacity) {
    throw new ErrorResponse('Event is full. Registration closed.', 400);
  }

  // 5. Create the registration
  const registration = await Registration.create({
    user: userId,
    event: eventId,
  });

  res.status(201).json({
    success: true,
    message: 'Registered for event successfully',
    data: registration,
  });
});

/**
 * @desc    Get all registrations of the logged-in user
 * @route   GET /api/registrations/my
 * @access  Private
 */
const getMyRegistrations = asyncHandler(async (req, res) => {
  const registrations = await Registration.find({ user: req.user._id })
    .populate('event', 'title description date time location capacity')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: registrations.length,
    data: registrations,
  });
});

/**
 * @desc    Cancel a registration
 * @route   DELETE /api/registrations/:id
 * @access  Private (owner of the registration, or admin)
 */
const cancelRegistration = asyncHandler(async (req, res) => {
  const registration = await Registration.findById(req.params.id);

  if (!registration) {
    throw new ErrorResponse('Registration not found', 404);
  }

  // Ownership check: users can only cancel their OWN registrations.
  // Admins are allowed to cancel any registration.
  const isOwner = registration.user.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';
  if (!isOwner && !isAdmin) {
    throw new ErrorResponse('Not authorized to cancel this registration', 403);
  }

  if (registration.status === 'cancelled') {
    throw new ErrorResponse('Registration is already cancelled', 400);
  }

  // Soft-cancel: keep the record for history, free up a seat
  registration.status = 'cancelled';
  await registration.save();

  res.status(200).json({
    success: true,
    message: 'Registration cancelled successfully',
    data: registration,
  });
});

module.exports = {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
};
