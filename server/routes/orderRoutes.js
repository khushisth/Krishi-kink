const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, farmerOrAdmin, adminOnly } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(protect);

// Customer routes
router.post('/', orderController.createOrder);
router.get('/', orderController.getOrders);
router.get('/:id', orderController.getOrderById);
router.put('/:id/cancel', orderController.cancelOrder);

// Farmer routes
router.get('/farmer/orders', farmerOrAdmin, orderController.getFarmerOrders);
router.put('/:id/status', farmerOrAdmin, orderController.updateOrderStatus);

// Admin routes
router.get('/admin/all', adminOnly, orderController.getAllOrders);

module.exports = router;
