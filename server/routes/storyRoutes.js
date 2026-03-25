const express = require('express');
const router = express.Router();
const storyController = require('../controllers/storyController');
const { protect, adminOnly, farmerOrAdmin } = require('../middleware/authMiddleware');
const { uploadSingle } = require('../middleware/uploadMiddleware');
const { storyValidator, idParamValidator } = require('../utils/validators');

// Public routes
router.get('/', storyController.getAllStories);
router.get('/featured', storyController.getFeaturedStories);
router.get('/:id', idParamValidator, storyController.getStoryById);

// Protected routes
router.post('/', protect, farmerOrAdmin, uploadSingle('image'), storyValidator, storyController.createStory);
router.put('/:id', protect, adminOnly, uploadSingle('image'), idParamValidator, storyController.updateStory);
router.delete('/:id', protect, adminOnly, idParamValidator, storyController.deleteStory);

module.exports = router;
