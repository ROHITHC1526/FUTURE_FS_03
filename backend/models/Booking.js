const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  trainer: {
    type: String,
    required: [true, 'Trainer selection is required'],
  },
  sessionType: {
    type: String,
    enum: ['personal', 'consultation', 'group', 'online'],
    required: [true, 'Session type is required'],
  },
  date: {
    type: String,
    required: [true, 'Date is required'],
  },
  time: {
    type: String,
    required: [true, 'Time slot is required'],
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'pending',
  },
  notes: String,
  contactName: {
    type: String,
    required: [true, 'Contact name is required'],
  },
  contactEmail: {
    type: String,
    required: [true, 'Contact email is required'],
  },
  contactPhone: String,
  price: Number,
  cancelReason: String,
  cancelledAt: Date,
  completedAt: Date,
}, {
  timestamps: true,
});

// Index for querying availability
bookingSchema.index({ trainer: 1, date: 1, time: 1, status: 1 });
bookingSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
