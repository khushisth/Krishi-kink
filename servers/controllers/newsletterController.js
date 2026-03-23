const { query } = require('../config/database');
const { getPagination, formatPaginationResponse } = require('../utils/helpers');

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter/subscribe
// @access  Public
const subscribe = async (req, res) => {
    try {
        const { email } = req.body;

        // Check if already subscribed
        const existing = await query('SELECT * FROM newsletter_subscribers WHERE email = ?', [email]);

        if (existing.length > 0) {
            // If previously unsubscribed, reactivate
            if (!existing[0].is_active) {
                await query(
                    'UPDATE newsletter_subscribers SET is_active = TRUE, unsubscribed_at = NULL, subscribed_at = NOW() WHERE id = ?',
                    [existing[0].id]
                );
                return res.json({
                    success: true,
                    message: 'Welcome back! You have been re-subscribed to our newsletter.'
                });
            }
            return res.status(400).json({
                success: false,
                message: 'This email is already subscribed to our newsletter.'
            });
        }

        await query('INSERT INTO newsletter_subscribers (email) VALUES (?)', [email]);

        res.status(201).json({
            success: true,
            message: 'Successfully subscribed to newsletter!'
        });
    } catch (error) {
        console.error('Subscribe error:', error);
        res.status(500).json({
            success: false,
            message: 'Error subscribing to newsletter'
        });
    }
};

// @desc    Unsubscribe from newsletter
// @route   POST /api/newsletter/unsubscribe
// @access  Public
const unsubscribe = async (req, res) => {
    try {
        const { email } = req.body;

        const existing = await query('SELECT * FROM newsletter_subscribers WHERE email = ?', [email]);

        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Email not found in our newsletter list.'
            });
        }

        if (!existing[0].is_active) {
            return res.status(400).json({
                success: false,
                message: 'This email is already unsubscribed.'
            });
        }

        await query(
            'UPDATE newsletter_subscribers SET is_active = FALSE, unsubscribed_at = NOW() WHERE id = ?',
            [existing[0].id]
        );

        res.json({
            success: true,
            message: 'Successfully unsubscribed from newsletter.'
        });
    } catch (error) {
        console.error('Unsubscribe error:', error);
        res.status(500).json({
            success: false,
            message: 'Error unsubscribing from newsletter'
        });
    }
};

// @desc    Get all subscribers
// @route   GET /api/newsletter
// @access  Private (Admin)
const getAllSubscribers = async (req, res) => {
    try {
        const { page, limit, active } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        let sql = 'SELECT * FROM newsletter_subscribers';
        let countSql = 'SELECT COUNT(*) as total FROM newsletter_subscribers';
        const params = [];
        const countParams = [];

        if (active !== undefined) {
            sql += ' WHERE is_active = ?';
            countSql += ' WHERE is_active = ?';
            params.push(active === 'true');
            countParams.push(active === 'true');
        }

        sql += ' ORDER BY subscribed_at DESC LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        const [subscribers, countResult] = await Promise.all([
            query(sql, params),
            query(countSql, countParams)
        ]);

        const total = countResult[0].total;

        // Get active count
        const activeResult = await query('SELECT COUNT(*) as count FROM newsletter_subscribers WHERE is_active = TRUE');

        res.json({
            success: true,
            activeCount: activeResult[0].count,
            ...formatPaginationResponse(subscribers, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get subscribers error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching subscribers'
        });
    }
};

// @desc    Delete subscriber
// @route   DELETE /api/newsletter/:id
// @access  Private (Admin)
const deleteSubscriber = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM newsletter_subscribers WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Subscriber not found'
            });
        }

        await query('DELETE FROM newsletter_subscribers WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Subscriber deleted successfully'
        });
    } catch (error) {
        console.error('Delete subscriber error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting subscriber'
        });
    }
};

module.exports = {
    subscribe,
    unsubscribe,
    getAllSubscribers,
    deleteSubscriber
};
