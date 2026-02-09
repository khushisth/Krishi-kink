const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { newsletterValidator, idParamValidator } = require('../utils/validators');

// Public routes
router.post('/subscribe', newsletterValidator, newsletterController.subscribe);
router.post('/unsubscribe', newsletterValidator, newsletterController.unsubscribe);

// Protected routes (Admin only)
router.get('/', protect, adminOnly, newsletterController.getAllSubscribers);
router.delete('/:id', protect, adminOnly, idParamValidator, newsletterController.deleteSubscriber);

module.exports = router;
