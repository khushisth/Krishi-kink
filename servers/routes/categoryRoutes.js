const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { uploadSingle } = require('../middleware/uploadMiddleware');
const { categoryValidator, idParamValidator } = require('../utils/validators');

// Public routes
router.get('/', categoryController.getAllCategories);
router.get('/:id', idParamValidator, categoryController.getCategoryById);

// Protected routes (Admin only)
router.post('/', protect, adminOnly, uploadSingle('image'), categoryValidator, categoryController.createCategory);
router.put('/:id', protect, adminOnly, uploadSingle('image'), idParamValidator, categoryController.updateCategory);
router.delete('/:id', protect, adminOnly, idParamValidator, categoryController.deleteCategory);

module.exports = router;
