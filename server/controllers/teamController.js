const { query } = require('../config/database');
const { deleteFile } = require('../middleware/uploadMiddleware');

// @desc    Get all team members
// @route   GET /api/team
// @access  Public
const getAllTeamMembers = async (req, res) => {
    try {
        const members = await query(`
            SELECT * FROM team_members 
            WHERE is_active = TRUE 
            ORDER BY order_index ASC, created_at ASC
        `);

        res.json({
            success: true,
            data: members
        });
    } catch (error) {
        console.error('Get team members error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching team members'
        });
    }
};

// @desc    Get single team member
// @route   GET /api/team/:id
// @access  Public
const getTeamMemberById = async (req, res) => {
    try {
        const members = await query('SELECT * FROM team_members WHERE id = ?', [req.params.id]);

        if (members.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Team member not found'
            });
        }

        res.json({
            success: true,
            data: members[0]
        });
    } catch (error) {
        console.error('Get team member error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching team member'
        });
    }
};

// @desc    Create team member
// @route   POST /api/team
// @access  Private (Admin)
const createTeamMember = async (req, res) => {
    try {
        const { name, name_ne, role, role_ne, bio, bio_ne, email, linkedin, order_index } = req.body;
        const image = req.file ? `uploads/team/${req.file.filename}` : null;

        const result = await query(
            `INSERT INTO team_members (name, name_ne, role, role_ne, image, bio, bio_ne, email, linkedin, order_index)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, name_ne || null, role, role_ne || null, image, bio, bio_ne || null, email, linkedin, order_index || 0]
        );

        const members = await query('SELECT * FROM team_members WHERE id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: 'Team member added successfully',
            data: members[0]
        });
    } catch (error) {
        console.error('Create team member error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating team member'
        });
    }
};

// @desc    Update team member
// @route   PUT /api/team/:id
// @access  Private (Admin)
const updateTeamMember = async (req, res) => {
    try {
        const { name, name_ne, role, role_ne, bio, bio_ne, email, linkedin, order_index, is_active } = req.body;
        
        const existing = await query('SELECT * FROM team_members WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Team member not found'
            });
        }

        // Handle image update
        let image = existing[0].image;
        if (req.file) {
            if (existing[0].image) {
                deleteFile(existing[0].image);
            }
            image = `uploads/team/${req.file.filename}`;
        }

        await query(
            `UPDATE team_members SET 
                name = ?, name_ne = ?, role = ?, role_ne = ?, image = ?, bio = ?, bio_ne = ?, email = ?, 
                linkedin = ?, order_index = ?, is_active = ?, updated_at = NOW()
             WHERE id = ?`,
            [
                name || existing[0].name,
                name_ne !== undefined ? name_ne : existing[0].name_ne,
                role || existing[0].role,
                role_ne !== undefined ? role_ne : existing[0].role_ne,
                image,
                bio !== undefined ? bio : existing[0].bio,
                bio_ne !== undefined ? bio_ne : existing[0].bio_ne,
                email || existing[0].email,
                linkedin || existing[0].linkedin,
                order_index !== undefined ? order_index : existing[0].order_index,
                is_active !== undefined ? is_active : existing[0].is_active,
                req.params.id
            ]
        );

        const members = await query('SELECT * FROM team_members WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Team member updated successfully',
            data: members[0]
        });
    } catch (error) {
        console.error('Update team member error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating team member'
        });
    }
};

// @desc    Delete team member
// @route   DELETE /api/team/:id
// @access  Private (Admin)
const deleteTeamMember = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM team_members WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Team member not found'
            });
        }

        // Delete image
        if (existing[0].image) {
            deleteFile(existing[0].image);
        }

        await query('DELETE FROM team_members WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Team member deleted successfully'
        });
    } catch (error) {
        console.error('Delete team member error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting team member'
        });
    }
};

module.exports = {
    getAllTeamMembers,
    getTeamMemberById,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember
};
