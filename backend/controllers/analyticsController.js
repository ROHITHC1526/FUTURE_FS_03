const User = require('../models/User');
const Booking = require('../models/Booking');
const Contact = require('../models/Contact');
const Blog = require('../models/Blog');
const Referral = require('../models/Referral');

/**
 * GET /api/analytics/dashboard
 * Admin dashboard analytics
 */
exports.getDashboard = async (req, res, next) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);

    const [
      totalUsers,
      newUsersThisMonth,
      totalBookings,
      pendingBookings,
      totalContacts,
      newContacts,
      totalReferrals,
      membershipBreakdown,
      bookingsByStatus,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'pending' }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      Referral.countDocuments(),
      User.aggregate([
        { $group: { _id: '$membership', count: { $sum: 1 } } },
      ]),
      Booking.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        users: { total: totalUsers, newThisMonth: newUsersThisMonth },
        bookings: { total: totalBookings, pending: pendingBookings, byStatus: bookingsByStatus },
        contacts: { total: totalContacts, new: newContacts },
        referrals: { total: totalReferrals },
        membershipBreakdown,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/analytics/revenue
 * Revenue estimates (based on bookings)
 */
exports.getRevenue = async (req, res, next) => {
  try {
    const revenueByMonth = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      {
        $group: {
          _id: { $substr: ['$date', 0, 7] },
          count: { $sum: 1 },
          revenue: { $sum: { $ifNull: ['$price', 0] } },
        },
      },
      { $sort: { _id: -1 } },
      { $limit: 12 },
    ]);

    res.json({ success: true, data: revenueByMonth });
  } catch (err) {
    next(err);
  }
};
