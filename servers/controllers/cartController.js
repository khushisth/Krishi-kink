const { query } = require('../config/database');

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    try {
        const cartItems = await query(`
            SELECT c.id, c.quantity, c.product_id,
                   p.name, p.price, p.unit, p.image, p.stock, p.is_active,
                   u.name as farmer_name
            FROM cart c
            JOIN products p ON c.product_id = p.id
            LEFT JOIN users u ON p.farmer_id = u.id
            WHERE c.user_id = ?
            ORDER BY c.created_at DESC
        `, [req.user.id]);

        // Calculate totals
        const subtotal = cartItems.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);

        res.json({
            success: true,
            data: {
                items: cartItems,
                itemCount: cartItems.length,
                subtotal: subtotal.toFixed(2),
                total: subtotal.toFixed(2)
            }
        });
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching cart'
        });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
    try {
        const { product_id, quantity = 1 } = req.body;

        // Check if product exists and is active
        const products = await query(
            'SELECT * FROM products WHERE id = ? AND is_active = TRUE',
            [product_id]
        );

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found or unavailable'
            });
        }

        const product = products[0];

        // Check stock
        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                message: `Only ${product.stock} items available in stock`
            });
        }

        // Check if item already in cart
        const existingItem = await query(
            'SELECT * FROM cart WHERE user_id = ? AND product_id = ?',
            [req.user.id, product_id]
        );

        if (existingItem.length > 0) {
            // Update quantity
            const newQuantity = existingItem[0].quantity + quantity;
            
            if (newQuantity > product.stock) {
                return res.status(400).json({
                    success: false,
                    message: `Only ${product.stock} items available in stock`
                });
            }

            await query(
                'UPDATE cart SET quantity = ?, updated_at = NOW() WHERE id = ?',
                [newQuantity, existingItem[0].id]
            );
        } else {
            // Add new item
            await query(
                'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
                [req.user.id, product_id, quantity]
            );
        }

        // Return updated cart
        const cartItems = await query(
            'SELECT COUNT(*) as count FROM cart WHERE user_id = ?',
            [req.user.id]
        );

        res.status(201).json({
            success: true,
            message: 'Item added to cart',
            cartCount: cartItems[0].count
        });
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding item to cart'
        });
    }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItem = async (req, res) => {
    try {
        const { quantity } = req.body;
        const cartItemId = req.params.id;

        // Get cart item
        const cartItems = await query(
            'SELECT c.*, p.stock FROM cart c JOIN products p ON c.product_id = p.id WHERE c.id = ? AND c.user_id = ?',
            [cartItemId, req.user.id]
        );

        if (cartItems.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        // Check stock
        if (quantity > cartItems[0].stock) {
            return res.status(400).json({
                success: false,
                message: `Only ${cartItems[0].stock} items available in stock`
            });
        }

        if (quantity <= 0) {
            // Remove item
            await query('DELETE FROM cart WHERE id = ?', [cartItemId]);
        } else {
            // Update quantity
            await query(
                'UPDATE cart SET quantity = ?, updated_at = NOW() WHERE id = ?',
                [quantity, cartItemId]
            );
        }

        res.json({
            success: true,
            message: 'Cart updated successfully'
        });
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating cart'
        });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
    try {
        const cartItemId = req.params.id;

        // Check if item exists and belongs to user
        const cartItems = await query(
            'SELECT * FROM cart WHERE id = ? AND user_id = ?',
            [cartItemId, req.user.id]
        );

        if (cartItems.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        await query('DELETE FROM cart WHERE id = ?', [cartItemId]);

        res.json({
            success: true,
            message: 'Item removed from cart'
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error removing item from cart'
        });
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
    try {
        await query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);

        res.json({
            success: true,
            message: 'Cart cleared successfully'
        });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error clearing cart'
        });
    }
};

// @desc    Get cart count
// @route   GET /api/cart/count
// @access  Private
const getCartCount = async (req, res) => {
    try {
        const result = await query(
            'SELECT COALESCE(SUM(quantity), 0) as count FROM cart WHERE user_id = ?',
            [req.user.id]
        );

        res.json({
            success: true,
            count: result[0].count
        });
    } catch (error) {
        console.error('Get cart count error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching cart count'
        });
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartCount
};
