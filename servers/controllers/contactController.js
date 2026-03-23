const { query } = require('../config/database');
const { getPagination, formatPaginationResponse } = require('../utils/helpers');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        const result = await query(
            'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject, message]
        );

        res.status(201).json({
            success: true,
            message: 'Message sent successfully. We\'ll get back to you soon!',
            data: {
                id: result.insertId
            }
        });
    } catch (error) {
        console.error('Submit contact error:', error);
        res.status(500).json({
            success: false,
            message: 'Error sending message'
        });
    }
};

// @desc    Get all messages
// @route   GET /api/contact
// @access  Private (Admin)
const getAllMessages = async (req, res) => {
    try {
        const { page, limit, is_read } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        let sql = 'SELECT * FROM contact_messages';
        let countSql = 'SELECT COUNT(*) as total FROM contact_messages';
        const params = [];
        const countParams = [];

        if (is_read !== undefined) {
            sql += ' WHERE is_read = ?';
            countSql += ' WHERE is_read = ?';
            params.push(is_read === 'true');
            countParams.push(is_read === 'true');
        }

        sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        const [messages, countResult] = await Promise.all([
            query(sql, params),
            query(countSql, countParams)
        ]);

        const total = countResult[0].total;

        // Get unread count
        const unreadResult = await query('SELECT COUNT(*) as count FROM contact_messages WHERE is_read = FALSE');

        res.json({
            success: true,
            unreadCount: unreadResult[0].count,
            ...formatPaginationResponse(messages, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get messages error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching messages'
        });
    }
};

// @desc    Get single message
// @route   GET /api/contact/:id
// @access  Private (Admin)
const getMessageById = async (req, res) => {
    try {
        const messages = await query('SELECT * FROM contact_messages WHERE id = ?', [req.params.id]);

        if (messages.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        // Mark as read
        await query('UPDATE contact_messages SET is_read = TRUE WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            data: { ...messages[0], is_read: true }
        });
    } catch (error) {
        console.error('Get message error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching message'
        });
    }
};

// @desc    Update message (mark read/add notes)
// @route   PUT /api/contact/:id
// @access  Private (Admin)
const updateMessage = async (req, res) => {
    try {
        const { is_read, admin_notes } = req.body;
        
        const existing = await query('SELECT * FROM contact_messages WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        await query(
            `UPDATE contact_messages SET 
                is_read = ?, admin_notes = ?, updated_at = NOW()
             WHERE id = ?`,
            [
                is_read !== undefined ? is_read : existing[0].is_read,
                admin_notes || existing[0].admin_notes,
                req.params.id
            ]
        );

        const messages = await query('SELECT * FROM contact_messages WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Message updated successfully',
            data: messages[0]
        });
    } catch (error) {
        console.error('Update message error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating message'
        });
    }
};

// @desc    Delete message
// @route   DELETE /api/contact/:id
// @access  Private (Admin)
const deleteMessage = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM contact_messages WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        await query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Message deleted successfully'
        });
    } catch (error) {
        console.error('Delete message error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting message'
        });
    }
};

module.exports = {
    submitContact,
    getAllMessages,
    getMessageById,
    updateMessage,
    deleteMessage
};
