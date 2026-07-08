const Event = require('../models/Event');
const Registration = require('../models/Registration');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get all events (with pagination, search & filters)
 * @route   GET /api/events?page=1&limit=10&search=tech&location=Karachi&date=2026-08-01
 * @access  Public
 */
const getEvents = asyncHandler(async (req, res) => {
  // ---- Pagination ----
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const skip = (page - 1) * limit;

  // ---- Search & Filters ----
  const query = {};

  // Case-insensitive search in title OR description
  if (req.query.search) {
    query.$or = [
      { title: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } },
    ];
  }

  // Filter by location (partial, case-insensitive match)
  if (req.query.location) {
    query.location = { $regex: req.query.location, $options: 'i' };
  }

  // Filter by exact date (events on a specific day)
  if (req.query.date) {
    const dayStart = new Date(req.query.date);
    const dayEnd = new Date(req.query.date);
    dayEnd.setDate(dayEnd.getDate() + 1);
    query.date = { $gte: dayStart, $lt: dayEnd };
  }

  const total = await Event.countDocuments(query);
  const events = await Event.find(query)
    .populate('createdBy', 'name email')
    .sort({ date: 1 }) // Upcoming events first
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: events.length,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
    data: events,
  });
});

/**
 * @desc    Get single event by ID (includes seats availability)
 * @route   GET /api/events/:id
 * @access  Public
 */
const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate(
    'createdBy',
    'name email'
  );

  if (!event) {
    throw new ErrorResponse('Event not found', 404);
  }

  // Count confirmed registrations to show remaining seats
  const registeredCount = await Registration.countDocuments({
    event: event._id,
    status: 'confirmed',
  });

  res.status(200).json({
    success: true,
    data: {
      ...event.toObject(),
      registeredCount,
      availableSeats: event.capacity - registeredCount,
    },
  });
});

/**
 * @desc    Create a new event
 * @route   POST /api/events
 * @access  Private (Admin only)
 */
const createEvent = asyncHandler(async (req, res) => {
  const { title, description, date, time, location, capacity } = req.body;

  const event = await Event.create({
    title,
    description,
    date,
    time,
    location,
    capacity,
    createdBy: req.user._id, // Set from the authenticated admin user
  });

  res.status(201).json({
    success: true,
    message: 'Event created successfully',
    data: event,
  });
});

/**
 * @desc    Update an event
 * @route   PUT /api/events/:id
 * @access  Private (Admin only)
 */
const updateEvent = asyncHandler(async (req, res) => {
  let event = await Event.findById(req.params.id);

  if (!event) {
    throw new ErrorResponse('Event not found', 404);
  }

  // If capacity is being reduced, make sure it does not go
  // below the number of already-confirmed registrations
  if (req.body.capacity !== undefined) {
    const registeredCount = await Registration.countDocuments({
      event: event._id,
      status: 'confirmed',
    });
    if (Number(req.body.capacity) < registeredCount) {
      throw new ErrorResponse(
        `Capacity cannot be less than current confirmed registrations (${registeredCount})`,
        400
      );
    }
  }

  // Only allow whitelisted fields to be updated
  const allowedFields = ['title', 'description', 'date', 'time', 'location', 'capacity'];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      event[field] = req.body[field];
    }
  });

  await event.save(); // save() re-runs schema validators

  res.status(200).json({
    success: true,
    message: 'Event updated successfully',
    data: event,
  });
});

/**
 * @desc    Delete an event (and its registrations)
 * @route   DELETE /api/events/:id
 * @access  Private (Admin only)
 */
const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    throw new ErrorResponse('Event not found', 404);
  }

  // Clean up: remove all registrations tied to this event
  await Registration.deleteMany({ event: event._id });
  await event.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Event and its registrations deleted successfully',
  });
});

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
