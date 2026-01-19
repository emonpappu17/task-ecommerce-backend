import { Router } from 'express';
import { authMiddleware } from '../../middlewares/auth';
import { productController } from './ProductController';
import { validateRequest } from '../../middlewares/errorHandler';
import { createProductSchema, updateProductSchema } from '../../utils/validation';

const router = Router();

/**
 * @route   GET /api/products
 * @desc    Get all products
 * @access  Public
 */
router.get('/', productController.getAll);

/**
 * @route   GET /api/products/:id
 * @desc    Get product by ID
 * @access  Public
 */
router.get('/:id', productController.getById);

/**
 * @route   GET /api/products/category/:category
 * @desc    Get products by category
 * @access  Public
 */
router.get('/category/:category', productController.getByCategory);

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @body    { name, description, price, category, stock, image, sku }
 * @access  Private (Admin)
 */
router.post('/', authMiddleware('admin'), validateRequest(createProductSchema), productController.create);

/**
 * @route   PUT /api/products/:id
 * @desc    Update product
 * @body    { name, description, price, category, stock, image }
 * @access  Private (Admin)
 */
router.put('/:id', authMiddleware('admin'), validateRequest(updateProductSchema), productController.update);

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product
 * @access  Private (Admin)
 */
router.delete('/:id', authMiddleware('admin'), productController.delete);


export default router;
