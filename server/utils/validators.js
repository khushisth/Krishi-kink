const { body, param, query, validationResult } = require('express-validator');

// Validation result middleware
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    next();
};

// Auth validators
const registerValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role')
        .optional()
        .isIn(['customer', 'farmer']).withMessage('Invalid role'),
    validate
];

const loginValidator = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email'),
    body('password')
        .notEmpty().withMessage('Password is required'),
    validate
];

// Product validators
const productValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Product name is required')
        .isLength({ max: 200 }).withMessage('Name cannot exceed 200 characters'),
    body('price')
        .notEmpty().withMessage('Price is required')
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category_id')
        .optional()
        .isInt().withMessage('Category ID must be an integer'),
    body('stock')
        .optional()
        .isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
    validate
];

// Category validators
const categoryValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Category name is required')
        .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    validate
];

// Team member validators
const teamMemberValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('role')
        .trim()
        .notEmpty().withMessage('Role is required')
        .isLength({ max: 100 }).withMessage('Role cannot exceed 100 characters'),
    validate
];

// Story validators
const storyValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('content')
        .trim()
        .notEmpty().withMessage('Content is required'),
    body('farmer_name')
        .trim()
        .notEmpty().withMessage('Farmer name is required'),
    validate
];

// Contact validators
const contactValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email'),
    body('message')
        .trim()
        .notEmpty().withMessage('Message is required'),
    validate
];

// Newsletter validators
const newsletterValidator = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email')
        .normalizeEmail(),
    validate
];

// ID parameter validator
const idParamValidator = [
    param('id')
        .isInt({ min: 1 }).withMessage('Invalid ID'),
    validate
];

module.exports = {
    validate,
    registerValidator,
    loginValidator,
    productValidator,
    categoryValidator,
    teamMemberValidator,
    storyValidator,
    contactValidator,
    newsletterValidator,
    idParamValidator
};
