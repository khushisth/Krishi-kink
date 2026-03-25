const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { contactValidator, idParamValidator } = require('../utils/validators');

// Public routes
router.post('/', contactValidator, contactController.submitContact);

// Protected routes (Admin only)
router.get('/', protect, adminOnly, contactController.getAllMessages);
router.get('/:id', protect, adminOnly, idParamValidator, contactController.getMessageById);
router.put('/:id', protect, adminOnly, idParamValidator, contactController.updateMessage);
router.delete('/:id', protect, adminOnly, idParamValidator, contactController.deleteMessage);

module.exports = router;
