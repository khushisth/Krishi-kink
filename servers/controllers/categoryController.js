const { query } = require('../config/database');
const { deleteFile } = require('../middleware/uploadMiddleware');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getAllCategories = async (req, res) => {
    try {
        const categories = await query(`
            SELECT c.*, COUNT(p.id) as product_count
            FROM categories c
            LEFT JOIN products p ON c.id = p.category_id AND p.is_active = TRUE
            WHERE c.is_active = TRUE
            GROUP BY c.id
            ORDER BY c.name ASC
        `);

        res.json({
            success: true,
            data: categories
        });
    } catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching categories'
        });
    }
};

// @desc    Get single category
// @route   GET /api/categories/:id
// @access  Public
const getCategoryById = async (req, res) => {
    try {
        const categories = await query(`
            SELECT c.*, COUNT(p.id) as product_count
            FROM categories c
            LEFT JOIN products p ON c.id = p.category_id AND p.is_active = TRUE
            WHERE c.id = ?
            GROUP BY c.id
        `, [req.params.id]);

        if (categories.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        res.json({
            success: true,
            data: categories[0]
        });
    } catch (error) {
        console.error('Get category error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching category'
        });
    }
};

// @desc    Create category
// @route   POST /api/categories
// @access  Private (Admin)
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        const image = req.file ? `uploads/categories/${req.file.filename}` : null;

        // Check if category already exists
        const existing = await query('SELECT id FROM categories WHERE name = ?', [name]);
        
        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Category with this name already exists'
            });
        }

        const result = await query(
            'INSERT INTO categories (name, description, image) VALUES (?, ?, ?)',
            [name, description, image]
        );

        const categories = await query('SELECT * FROM categories WHERE id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: categories[0]
        });
    } catch (error) {
        console.error('Create category error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating category'
        });
    }
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private (Admin)
const updateCategory = async (req, res) => {
    try {
        const { name, description, is_active } = req.body;
        
        const existing = await query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        // Check for duplicate name
        if (name && name !== existing[0].name) {
            const duplicate = await query('SELECT id FROM categories WHERE name = ? AND id != ?', [name, req.params.id]);
            if (duplicate.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Category with this name already exists'
                });
            }
        }

        // Handle image update
        let image = existing[0].image;
        if (req.file) {
            if (existing[0].image) {
                deleteFile(existing[0].image);
            }
            image = `uploads/categories/${req.file.filename}`;
        }

        await query(
            `UPDATE categories SET 
                name = ?, description = ?, image = ?, is_active = ?, updated_at = NOW()
             WHERE id = ?`,
            [
                name || existing[0].name,
                description || existing[0].description,
                image,
                is_active !== undefined ? is_active : existing[0].is_active,
                req.params.id
            ]
        );

        const categories = await query('SELECT * FROM categories WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Category updated successfully',
            data: categories[0]
        });
    } catch (error) {
        console.error('Update category error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating category'
        });
    }
};

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private (Admin)
const deleteCategory = async (req, res) => {
    try {
        const existing = await query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        // Check if category has products
        const products = await query('SELECT COUNT(*) as count FROM products WHERE category_id = ?', [req.params.id]);
        
        if (products[0].count > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete category with existing products. Please remove or reassign products first.'
            });
        }

        // Delete image
        if (existing[0].image) {
            deleteFile(existing[0].image);
        }

        await query('DELETE FROM categories WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Category deleted successfully'
        });
    } catch (error) {
        console.error('Delete category error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting category'
        });
    }
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
