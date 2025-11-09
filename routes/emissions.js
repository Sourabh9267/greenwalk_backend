const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { addEmission, getSummary, getByCategory, getOverTime } = require('../controllers/emissionController');
const router = express.Router();

// All routes here are protected and require a valid token

// POST /api/emissions - Add a new emission record
router.route('/').post(protect, addEmission);

// GET /api/emissions/summary - Get aggregated stats
router.route('/summary').get(protect, getSummary);
    
// GET /api/emissions/by-category - Get emissions grouped by category
router.route('/by-category').get(protect, getByCategory);

// GET /api/emissions/over-time - Get time-series data
router.route('/over-time').get(protect, getOverTime);

module.exports = router;