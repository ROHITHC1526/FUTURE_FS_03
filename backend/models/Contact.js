const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  phone: String,
  subject: {
    type: String,
    enum: ['membership', 'training', 'general', 'complaint'],
    default: 'general',
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    minlength: [10, 'Message must be at least 10 characters'],
  },
  status: {
    type: String,
    enum: ['new', 'in-progress', 'resolved', 'closed'],
    default: 'new',
  },
  adminNotes: String,
  respondedAt: Date,
}, {
  timestamps: true,
});

module.exports = mongoose.model('Contact', contactSchema);
