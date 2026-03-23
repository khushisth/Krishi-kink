const { query } = require('../config/database');
const { getPagination, formatPaginationResponse } = require('../utils/helpers');
const { deleteFile } = require('../middleware/uploadMiddleware');

// @desc    Get all stories
// @route   GET /api/stories
// @access  Public
const getAllStories = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        const [stories, countResult] = await Promise.all([
            query(`
                SELECT * FROM farmer_stories 
                WHERE is_active = TRUE 
                ORDER BY created_at DESC
                LIMIT ? OFFSET ?
            `, [limitNum, offset]),
            query('SELECT COUNT(*) as total FROM farmer_stories WHERE is_active = TRUE')
        ]);

        const total = countResult[0].total;

        res.json({
            success: true,
            ...formatPaginationResponse(stories, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get stories error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching stories'
        });
    }
};

// @desc    Get featured stories
// @route   GET /api/stories/featured
// @access  Public
const getFeaturedStories = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 4;
        
        const stories = await query(`
            SELECT * FROM farmer_stories 
            WHERE is_active = TRUE AND is_featured = TRUE
            ORDER BY created_at DESC
            LIMIT ?
        `, [limit]);

        res.json({
            success: true,
            data: stories
        });
    } catch (error) {
        console.error('Get featured stories error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching featured stories'
        });
    }
};

// @desc    Get single story
// @route   GET /api/stories/:id
// @access  Public
const getStoryById = async (req, res) => {
    try {
        const stories = await query('SELECT * FROM farmer_stories WHERE id = ?', [req.params.id]);

        if (stories.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Story not found'
            });
        }

        res.json({
            success: true,
            data: stories[0]
        });
    } catch (error) {
        console.error('Get story error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching story'
        });
    }
};

// @desc    Create story
// @route   POST /api/stories
// @access  Private (Farmer/Admin)
const createStory = async (req, res) => {
    try {
        const { title, content, farmer_name, farm_name, location, is_featured } = req.body;
        const image = req.file ? `uploads/stories/${req.file.filename}` : null;

        const result = await query(
            `INSERT INTO farmer_stories (title, content, farmer_name, farm_name, location, image, is_featured)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [title, content, farmer_name, farm_name, location, image, is_featured || false]
        );

        const stories = await query('SELECT * FROM farmer_stories WHERE id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: 'Story created successfully',
            data: stories[0]
        });
    } catch (error) {
        console.error('Create story error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating story'
        });
    }
};

// @desc    Update story
// @route   PUT /api/stories/:id
// @access  Private (Admin)
const updateStory = async (req, res) => {
    try {
        const { title, content, farmer_name, farm_name, location, is_featured, is_active } = req.body;
        
        const existing = await query('SELECT * FROM farmer_stories WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Story not found'
            });
        }

        // Handle image update
        let image = existing[0].image;
        if (req.file) {
            if (existing[0].image) {
                deleteFile(existing[0].image);
            }
            image = `uploads/stories/${req.file.filename}`;
        }

        await query(
            `UPDATE farmer_stories SET 
                title = ?, content = ?, farmer_name = ?, farm_name = ?, 
                location = ?, image = ?, is_featured = ?, is_active = ?, updated_at = NOW()
             WHERE id = ?`,
            [
                title || existing[0].title,
                content || existing[0].content,
                farmer_name || existing[0].farmer_name,
                farm_name || existing[0].farm_name,
                location || existing[0].location,
                image,
                is_featured !== undefined ? is_featured : existing[0].is_featured,
                is_active !== undefined ? is_active : existing[0].is_active,
                req.params.id
            ]
        );

        const stories = await query('SELECT * FROM farmer_stories WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Story updated successfully',
            data: stories[0]
        });
    } catch (error) {
        console.error('Update story error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating story'
        });
    }
};

// @desc    Delete story
// @route   DELETE /api/stories/:id
// @access  Private (Admin)
const deleteStory = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM farmer_stories WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Story not found'
            });
        }

        // Delete image
        if (existing[0].image) {
            deleteFile(existing[0].image);
        }

        await query('DELETE FROM farmer_stories WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Story deleted successfully'
        });
    } catch (error) {
        console.error('Delete story error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting story'
        });
    }
};

module.exports = {
    getAllStories,
    getFeaturedStories,
    getStoryById,
    createStory,
    updateStory,
    deleteStory
};
