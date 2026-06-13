const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  getAvailability,
  confirmBooking,
  cancelBooking,
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// Public (or guest) booking
router.post('/', createBooking);

// Protected
router.get('/mine', protect, getMyBookings);
router.get('/availability/:trainerId/:date', getAvailability);

// Admin
router.get('/', protect, authorize('admin'), getAllBookings);
router.put('/:id/confirm', protect, authorize('admin', 'trainer'), confirmBooking);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
