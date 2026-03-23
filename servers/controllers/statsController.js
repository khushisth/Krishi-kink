const { query } = require('../config/database');

// @desc    Get all stats
// @route   GET /api/stats
// @access  Public
const getAllStats = async (req, res) => {
    try {
        const stats = await query(`
            SELECT * FROM impact_stats 
            WHERE is_active = TRUE 
            ORDER BY order_index ASC
        `);

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching statistics'
        });
    }
};

// @desc    Create stat
// @route   POST /api/stats
// @access  Private (Admin)
const createStat = async (req, res) => {
    try {
        const { label, value, suffix, description, icon, order_index } = req.body;

        const result = await query(
            `INSERT INTO impact_stats (label, value, suffix, description, icon, order_index)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [label, value, suffix, description, icon, order_index || 0]
        );

        const stats = await query('SELECT * FROM impact_stats WHERE id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: 'Statistic created successfully',
            data: stats[0]
        });
    } catch (error) {
        console.error('Create stat error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating statistic'
        });
    }
};

// @desc    Update stat
// @route   PUT /api/stats/:id
// @access  Private (Admin)
const updateStat = async (req, res) => {
    try {
        const { label, value, suffix, description, icon, order_index, is_active } = req.body;
        
        const existing = await query('SELECT * FROM impact_stats WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Statistic not found'
            });
        }

        await query(
            `UPDATE impact_stats SET 
                label = ?, value = ?, suffix = ?, description = ?, 
                icon = ?, order_index = ?, is_active = ?, updated_at = NOW()
             WHERE id = ?`,
            [
                label || existing[0].label,
                value || existing[0].value,
                suffix !== undefined ? suffix : existing[0].suffix,
                description || existing[0].description,
                icon || existing[0].icon,
                order_index !== undefined ? order_index : existing[0].order_index,
                is_active !== undefined ? is_active : existing[0].is_active,
                req.params.id
            ]
        );

        const stats = await query('SELECT * FROM impact_stats WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Statistic updated successfully',
            data: stats[0]
        });
    } catch (error) {
        console.error('Update stat error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating statistic'
        });
    }
};

// @desc    Delete stat
// @route   DELETE /api/stats/:id
// @access  Private (Admin)
const deleteStat = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM impact_stats WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Statistic not found'
            });
        }

        await query('DELETE FROM impact_stats WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Statistic deleted successfully'
        });
    } catch (error) {
        console.error('Delete stat error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting statistic'
        });
    }
};

module.exports = {
    getAllStats,
    createStat,
    updateStat,
    deleteStat
};
