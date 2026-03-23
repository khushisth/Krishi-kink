const { query } = require('../config/database');
const { getPagination, formatPaginationResponse } = require('../utils/helpers');

// Generate unique order number
const generateOrderNumber = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `KL-${timestamp}-${random}`;
};

// @desc    Create order from cart
// @route   POST /api/orders
// @access  Private (Customer)
const createOrder = async (req, res) => {
    try {
        const { shipping_name, shipping_phone, shipping_address, payment_method, notes } = req.body;

        // Get cart items
        const cartItems = await query(`
            SELECT c.*, p.name, p.price, p.stock, p.farmer_id, p.is_active
            FROM cart c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = ?
        `, [req.user.id]);

        if (cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart is empty'
            });
        }

        // Validate stock and product availability
        for (const item of cartItems) {
            if (!item.is_active) {
                return res.status(400).json({
                    success: false,
                    message: `Product "${item.name}" is no longer available`
                });
            }
            if (item.quantity > item.stock) {
                return res.status(400).json({
                    success: false,
                    message: `Not enough stock for "${item.name}". Only ${item.stock} available.`
                });
            }
        }

        // Calculate total
        const totalAmount = cartItems.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);

        // Generate order number
        const orderNumber = generateOrderNumber();

        // Create order
        const orderResult = await query(`
            INSERT INTO orders (user_id, order_number, total_amount, shipping_name, shipping_phone, shipping_address, payment_method, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [req.user.id, orderNumber, totalAmount, shipping_name, shipping_phone, shipping_address, payment_method || 'cod', notes]);

        const orderId = orderResult.insertId;

        // Create order items and update stock
        for (const item of cartItems) {
            const subtotal = item.price * item.quantity;
            
            // Insert order item
            await query(`
                INSERT INTO order_items (order_id, product_id, farmer_id, product_name, product_price, quantity, subtotal)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `, [orderId, item.product_id, item.farmer_id, item.name, item.price, item.quantity, subtotal]);

            // Update product stock
            await query(
                'UPDATE products SET stock = stock - ? WHERE id = ?',
                [item.quantity, item.product_id]
            );
        }

        // Clear cart
        await query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);

        res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            data: {
                order_id: orderId,
                order_number: orderNumber,
                total_amount: totalAmount
            }
        });
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating order'
        });
    }
};

// @desc    Get user's orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
    try {
        const { page, limit, status } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        let sql = `
            SELECT o.*, 
                   (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
            FROM orders o
            WHERE o.user_id = ?
        `;
        let countSql = 'SELECT COUNT(*) as total FROM orders WHERE user_id = ?';
        const params = [req.user.id];
        const countParams = [req.user.id];

        if (status) {
            sql += ' AND o.status = ?';
            countSql += ' AND status = ?';
            params.push(status);
            countParams.push(status);
        }

        sql += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        const [orders, countResult] = await Promise.all([
            query(sql, params),
            query(countSql, countParams)
        ]);

        const total = countResult[0].total;

        res.json({
            success: true,
            ...formatPaginationResponse(orders, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching orders'
        });
    }
};

// @desc    Get single order details
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
    try {
        // Get order
        const orders = await query(`
            SELECT o.*, u.name as customer_name, u.email as customer_email
            FROM orders o
            JOIN users u ON o.user_id = u.id
            WHERE o.id = ? AND (o.user_id = ? OR ? = 'admin')
        `, [req.params.id, req.user.id, req.user.role]);

        if (orders.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // Get order items
        const items = await query(`
            SELECT oi.*, p.image, u.name as farmer_name
            FROM order_items oi
            LEFT JOIN products p ON oi.product_id = p.id
            LEFT JOIN users u ON oi.farmer_id = u.id
            WHERE oi.order_id = ?
        `, [req.params.id]);

        res.json({
            success: true,
            data: {
                ...orders[0],
                items
            }
        });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching order'
        });
    }
};

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
    try {
        // Get order
        const orders = await query(
            'SELECT * FROM orders WHERE id = ? AND user_id = ?',
            [req.params.id, req.user.id]
        );

        if (orders.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        const order = orders[0];

        // Check if order can be cancelled
        if (!['pending', 'confirmed'].includes(order.status)) {
            return res.status(400).json({
                success: false,
                message: 'Order cannot be cancelled at this stage'
            });
        }

        // Restore stock
        const items = await query(
            'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
            [req.params.id]
        );

        for (const item of items) {
            await query(
                'UPDATE products SET stock = stock + ? WHERE id = ?',
                [item.quantity, item.product_id]
            );
        }

        // Update order status
        await query(
            'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
            ['cancelled', req.params.id]
        );

        res.json({
            success: true,
            message: 'Order cancelled successfully'
        });
    } catch (error) {
        console.error('Cancel order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error cancelling order'
        });
    }
};

// @desc    Get farmer's orders (orders containing their products)
// @route   GET /api/orders/farmer
// @access  Private (Farmer)
const getFarmerOrders = async (req, res) => {
    try {
        const { page, limit, status } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        let sql = `
            SELECT DISTINCT o.*, u.name as customer_name, u.phone as customer_phone
            FROM orders o
            JOIN order_items oi ON o.id = oi.order_id
            JOIN users u ON o.user_id = u.id
            WHERE oi.farmer_id = ?
        `;
        let countSql = `
            SELECT COUNT(DISTINCT o.id) as total
            FROM orders o
            JOIN order_items oi ON o.id = oi.order_id
            WHERE oi.farmer_id = ?
        `;
        const params = [req.user.id];
        const countParams = [req.user.id];

        if (status) {
            sql += ' AND o.status = ?';
            countSql += ' AND o.status = ?';
            params.push(status);
            countParams.push(status);
        }

        sql += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        const [orders, countResult] = await Promise.all([
            query(sql, params),
            query(countSql, countParams)
        ]);

        // Get items for each order (only farmer's products)
        for (const order of orders) {
            order.items = await query(`
                SELECT oi.*, p.image
                FROM order_items oi
                LEFT JOIN products p ON oi.product_id = p.id
                WHERE oi.order_id = ? AND oi.farmer_id = ?
            `, [order.id, req.user.id]);
        }

        const total = countResult[0].total;

        res.json({
            success: true,
            ...formatPaginationResponse(orders, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get farmer orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching orders'
        });
    }
};

// @desc    Update order status (Admin/Farmer)
// @route   PUT /api/orders/:id/status
// @access  Private (Admin/Farmer)
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        // Check if order exists and user has access
        let orders;
        if (req.user.role === 'admin') {
            orders = await query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
        } else {
            // Farmer can only update orders containing their products
            orders = await query(`
                SELECT DISTINCT o.*
                FROM orders o
                JOIN order_items oi ON o.id = oi.order_id
                WHERE o.id = ? AND oi.farmer_id = ?
            `, [req.params.id, req.user.id]);
        }

        if (orders.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // If cancelling, restore stock
        if (status === 'cancelled' && orders[0].status !== 'cancelled') {
            const items = await query(
                'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
                [req.params.id]
            );

            for (const item of items) {
                await query(
                    'UPDATE products SET stock = stock + ? WHERE id = ?',
                    [item.quantity, item.product_id]
                );
            }
        }

        await query(
            'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
            [status, req.params.id]
        );

        res.json({
            success: true,
            message: 'Order status updated successfully'
        });
    } catch (error) {
        console.error('Update order status error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating order status'
        });
    }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders/admin/all
// @access  Private (Admin)
const getAllOrders = async (req, res) => {
    try {
        const { page, limit, status, search } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        let sql = `
            SELECT o.*, u.name as customer_name, u.email as customer_email,
                   (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
            FROM orders o
            JOIN users u ON o.user_id = u.id
            WHERE 1=1
        `;
        let countSql = 'SELECT COUNT(*) as total FROM orders o WHERE 1=1';
        const params = [];
        const countParams = [];

        if (status) {
            sql += ' AND o.status = ?';
            countSql += ' AND o.status = ?';
            params.push(status);
            countParams.push(status);
        }

        if (search) {
            sql += ' AND (o.order_number LIKE ? OR u.name LIKE ?)';
            countSql += ' AND (o.order_number LIKE ? OR EXISTS (SELECT 1 FROM users u2 WHERE u2.id = o.user_id AND u2.name LIKE ?))';
            const searchTerm = `%${search}%`;
            params.push(searchTerm, searchTerm);
            countParams.push(searchTerm, searchTerm);
        }

        sql += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        const [orders, countResult] = await Promise.all([
            query(sql, params),
            query(countSql, countParams)
        ]);

        const total = countResult[0].total;

        res.json({
            success: true,
            ...formatPaginationResponse(orders, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get all orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching orders'
        });
    }
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById,
    cancelOrder,
    getFarmerOrders,
    updateOrderStatus,
    getAllOrders
};
