const express = require('express');
const router = express.Router();
const {
  submitContact,
  getAllContacts,
  updateContactStatus,
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

// Public
router.post('/', submitContact);

// Admin
router.get('/', protect, authorize('admin'), getAllContacts);
router.put('/:id/status', protect, authorize('admin'), updateContactStatus);

module.exports = router;
