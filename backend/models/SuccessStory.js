const mongoose = require('mongoose');

const successStorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
  },
  age: Number,
  gender: String,
  weightBefore: Number,
  weightAfter: Number,
  duration: String,
  goal: String,
  story: String,
  excerpt: String,
  beforeImage: String,
  afterImage: String,
  isVerified: {
    type: Boolean,
    default: false,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  trainer: String,
}, {
  timestamps: true,
});

module.exports = mongoose.model('SuccessStory', successStorySchema);
