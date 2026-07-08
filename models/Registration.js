const mongoose = require('mongoose');

/**
 * Registration Schema
 * - Links a User to an Event (many-to-many via this join collection).
 * - A compound unique index on (user, event) prevents duplicate registrations
 *   at the database level, in addition to the application-level check.
 */
const registrationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    registrationDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

// Prevent the same user from registering for the same event twice (DB-level guard)
registrationSchema.index({ user: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);
