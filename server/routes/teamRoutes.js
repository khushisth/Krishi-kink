const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { uploadSingle } = require('../middleware/uploadMiddleware');
const { teamMemberValidator, idParamValidator } = require('../utils/validators');

// Public routes
router.get('/', teamController.getAllTeamMembers);
router.get('/:id', idParamValidator, teamController.getTeamMemberById);

// Protected routes (Admin only)
router.post('/', protect, adminOnly, uploadSingle('image'), teamMemberValidator, teamController.createTeamMember);
router.put('/:id', protect, adminOnly, uploadSingle('image'), idParamValidator, teamController.updateTeamMember);
router.delete('/:id', protect, adminOnly, idParamValidator, teamController.deleteTeamMember);

module.exports = router;
