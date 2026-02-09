const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { idParamValidator } = require('../utils/validators');

// Public routes
router.get('/', statsController.getAllStats);

// Protected routes (Admin only)
router.post('/', protect, adminOnly, statsController.createStat);
router.put('/:id', protect, adminOnly, idParamValidator, statsController.updateStat);
router.delete('/:id', protect, adminOnly, idParamValidator, statsController.deleteStat);

module.exports = router;
