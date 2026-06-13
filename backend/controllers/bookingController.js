const Booking = require('../models/Booking');
const { sendBookingConfirmationEmail, sendBookingCancellationEmail } = require('../utils/emailService');

/**
 * POST /api/bookings
 */
exports.createBooking = async (req, res, next) => {
  try {
    const bookingData = {
      ...req.body,
      user: req.user?._id || undefined,
    };

    // Check for existing booking at same slot
    const existing = await Booking.findOne({
      trainer: bookingData.trainer,
      date: bookingData.date,
      time: bookingData.time,
      status: { $in: ['pending', 'confirmed'] },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked. Please choose another.',
      });
    }

    const booking = await Booking.create(bookingData);

    // Send booking confirmation email (non-blocking)
    if (booking.contactEmail) {
      sendBookingConfirmationEmail({
        contactEmail: booking.contactEmail,
        contactName: booking.contactName,
        trainer: booking.trainer,
        sessionType: booking.sessionType,
        date: booking.date,
        time: booking.time,
      }).catch((err) => console.error('Booking email error:', err.message));
    }

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/bookings/mine
 */
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/bookings (admin)
 */
exports.getAllBookings = async (req, res, next) => {
  try {
    const { status, trainer, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (trainer) query.trainer = trainer;

    const bookings = await Booking.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      count: bookings.length,
      total,
      pages: Math.ceil(total / limit),
      data: bookings,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/bookings/availability/:trainerId/:date
 */
exports.getAvailability = async (req, res, next) => {
  try {
    const { trainerId, date } = req.params;

    const bookedSlots = await Booking.find({
      trainer: trainerId,
      date,
      status: { $in: ['pending', 'confirmed'] },
    }).select('time');

    const bookedTimes = bookedSlots.map((b) => b.time);

    res.json({ success: true, bookedTimes, date, trainerId });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/bookings/:id/confirm
 */
exports.confirmBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'confirmed' },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/bookings/:id/cancel
 */
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        status: 'cancelled',
        cancelReason: req.body.reason || 'No reason provided',
        cancelledAt: new Date(),
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Send cancellation email (non-blocking)
    if (booking.contactEmail) {
      sendBookingCancellationEmail({
        contactEmail: booking.contactEmail,
        contactName: booking.contactName,
        date: booking.date,
        time: booking.time,
        reason: booking.cancelReason,
      }).catch((err) => console.error('Cancel email error:', err.message));
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};
