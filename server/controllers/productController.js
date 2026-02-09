const { query } = require('../config/database');
const { getPagination, formatPaginationResponse } = require('../utils/helpers');
const { deleteFile } = require('../middleware/uploadMiddleware');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getAllProducts = async (req, res) => {
    try {
        const { page, limit, category, search, minPrice, maxPrice, sortBy, order, organic } = req.query;
        const { page: pageNum, limit: limitNum, offset } = getPagination(page, limit);

        // Build query
        let sql = `
            SELECT p.*, c.name as category_name, u.name as farmer_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            LEFT JOIN users u ON p.farmer_id = u.id
            WHERE p.is_active = TRUE
        `;
        let countSql = 'SELECT COUNT(*) as total FROM products p WHERE p.is_active = TRUE';
        const params = [];
        const countParams = [];

        // Add filters
        if (category) {
            sql += ' AND p.category_id = ?';
            countSql += ' AND p.category_id = ?';
            params.push(category);
            countParams.push(category);
        }

        if (search) {
            sql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
            countSql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
            const searchTerm = `%${search}%`;
            params.push(searchTerm, searchTerm);
            countParams.push(searchTerm, searchTerm);
        }

        if (minPrice) {
            sql += ' AND p.price >= ?';
            countSql += ' AND p.price >= ?';
            params.push(parseFloat(minPrice));
            countParams.push(parseFloat(minPrice));
        }

        if (maxPrice) {
            sql += ' AND p.price <= ?';
            countSql += ' AND p.price <= ?';
            params.push(parseFloat(maxPrice));
            countParams.push(parseFloat(maxPrice));
        }

        if (organic === 'true') {
            sql += ' AND p.is_organic = TRUE';
            countSql += ' AND p.is_organic = TRUE';
        }

        // Add sorting
        const allowedSortFields = ['price', 'name', 'created_at'];
        const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
        const sortOrder = order === 'asc' ? 'ASC' : 'DESC';
        sql += ` ORDER BY p.${sortField} ${sortOrder}`;

        // Add pagination
        sql += ' LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        // Execute queries
        const [products, countResult] = await Promise.all([
            query(sql, params),
            query(countSql, countParams)
        ]);

        const total = countResult[0].total;

        res.json({
            success: true,
            ...formatPaginationResponse(products, total, pageNum, limitNum)
        });
    } catch (error) {
        console.error('Get products error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching products'
        });
    }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 8;
        
        const products = await query(`
            SELECT p.*, c.name as category_name, u.name as farmer_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            LEFT JOIN users u ON p.farmer_id = u.id
            WHERE p.is_active = TRUE AND p.is_featured = TRUE
            ORDER BY p.created_at DESC
            LIMIT ?
        `, [limit]);

        res.json({
            success: true,
            data: products
        });
    } catch (error) {
        console.error('Get featured products error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching featured products'
        });
    }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const products = await query(`
            SELECT p.*, c.name as category_name, c.description as category_description,
                   u.name as farmer_name, u.avatar as farmer_avatar
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            LEFT JOIN users u ON p.farmer_id = u.id
            WHERE p.id = ?
        `, [req.params.id]);

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: products[0]
        });
    } catch (error) {
        console.error('Get product error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product'
        });
    }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private (Farmer/Admin)
const createProduct = async (req, res) => {
    try {
        const { name, description, price, unit, category_id, stock, is_organic, is_featured } = req.body;
        const image = req.file ? `uploads/products/${req.file.filename}` : null;
        const farmer_id = req.user.id;

        const result = await query(
            `INSERT INTO products (name, description, price, unit, category_id, farmer_id, image, stock, is_organic, is_featured)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, description, price, unit || 'kg', category_id, farmer_id, image, stock || 0, is_organic || false, is_featured || false]
        );

        const products = await query('SELECT * FROM products WHERE id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: products[0]
        });
    } catch (error) {
        console.error('Create product error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating product'
        });
    }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Farmer/Admin)
const updateProduct = async (req, res) => {
    try {
        const { name, description, price, unit, category_id, stock, is_organic, is_featured, is_active } = req.body;
        
        // Check if product exists
        const existing = await query('SELECT * FROM products WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Check ownership (unless admin)
        if (req.user.role !== 'admin' && existing[0].farmer_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this product'
            });
        }

        // Handle image update
        let image = existing[0].image;
        if (req.file) {
            // Delete old image
            if (existing[0].image) {
                deleteFile(existing[0].image);
            }
            image = `uploads/products/${req.file.filename}`;
        }

        await query(
            `UPDATE products SET 
                name = ?, description = ?, price = ?, unit = ?, category_id = ?,
                image = ?, stock = ?, is_organic = ?, is_featured = ?, is_active = ?,
                updated_at = NOW()
             WHERE id = ?`,
            [
                name || existing[0].name,
                description || existing[0].description,
                price || existing[0].price,
                unit || existing[0].unit,
                category_id || existing[0].category_id,
                image,
                stock !== undefined ? stock : existing[0].stock,
                is_organic !== undefined ? is_organic : existing[0].is_organic,
                is_featured !== undefined ? is_featured : existing[0].is_featured,
                is_active !== undefined ? is_active : existing[0].is_active,
                req.params.id
            ]
        );

        const products = await query('SELECT * FROM products WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Product updated successfully',
            data: products[0]
        });
    } catch (error) {
        console.error('Update product error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating product'
        });
    }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Farmer/Admin)
const deleteProduct = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM products WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Check ownership (unless admin)
        if (req.user.role !== 'admin' && existing[0].farmer_id !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this product'
            });
        }

        // Delete image
        if (existing[0].image) {
            deleteFile(existing[0].image);
        }

        await query('DELETE FROM products WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        console.error('Delete product error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting product'
        });
    }
};

module.exports = {
    getAllProducts,
    getFeaturedProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
