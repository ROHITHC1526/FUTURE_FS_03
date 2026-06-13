const express = require('express');
const router = express.Router();
const { getDashboard, getRevenue } = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/dashboard', protect, authorize('admin'), getDashboard);
router.get('/revenue', protect, authorize('admin'), getRevenue);

module.exports = router;
