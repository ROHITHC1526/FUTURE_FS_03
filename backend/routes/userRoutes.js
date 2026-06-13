const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getMyReferrals,
  getAllUsers,
  updateUserRole,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// Protected user routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/referrals', protect, getMyReferrals);

// Admin routes
router.get('/', protect, authorize('admin'), getAllUsers);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);

module.exports = router;
