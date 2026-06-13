const User = require('../models/User');
const Referral = require('../models/Referral');

/**
 * GET /api/users/profile
 */
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/profile
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name', 'phone', 'bio', 'fitnessGoal', 'height', 'weight', 'age', 'gender'];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/users/referrals
 */
exports.getMyReferrals = async (req, res, next) => {
  try {
    const referrals = await Referral.find({ referrer: req.user.id })
      .populate('referred', 'name email createdAt')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: referrals.length,
      referralCode: req.user.referralCode,
      credits: req.user.referralCredits,
      data: referrals,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/users (admin)
 */
exports.getAllUsers = async (req, res, next) => {
  try {
    const { role, membership, page = 1, limit = 20, search } = req.query;
    const query = {};
    if (role) query.role = role;
    if (membership) query.membership = membership;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-refreshToken -resetPasswordToken -resetPasswordExpire');

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      count: users.length,
      total,
      pages: Math.ceil(total / limit),
      data: users,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/:id/role (admin)
 */
exports.updateUserRole = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};
