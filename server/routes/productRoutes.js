const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, farmerOrAdmin, adminOnly } = require('../middleware/authMiddleware');
const { uploadSingle } = require('../middleware/uploadMiddleware');
const { productValidator, idParamValidator } = require('../utils/validators');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/:id', idParamValidator, productController.getProductById);

// Protected routes (Farmer or Admin)
router.post('/', protect, farmerOrAdmin, uploadSingle('image'), productValidator, productController.createProduct);
router.put('/:id', protect, farmerOrAdmin, uploadSingle('image'), idParamValidator, productController.updateProduct);
router.delete('/:id', protect, farmerOrAdmin, idParamValidator, productController.deleteProduct);

module.exports = router;
