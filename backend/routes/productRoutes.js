const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const upload = require('../middleware/uploadMiddleware');

router.get('/', ProductController.getAllProducts);
router.get('/stats', ProductController.getStats);
router.get('/types', ProductController.getProductTypes);
router.get('/category/:category', ProductController.getProductsByCategory);
router.get('/:id', ProductController.getProductById);
router.post('/', upload.single('image'), ProductController.createProduct);
router.put('/:id', upload.single('image'), ProductController.updateProduct);
router.delete('/:id', ProductController.deleteProduct);

module.exports = router;
