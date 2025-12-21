const ProductService = require('../services/productService');

class ProductController {

    static async getAllProducts(req, res) {
        try {
            const products = await ProductService.getAllProducts();
            res.json(products);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getStats(req, res) {
        try {
            const stats = await ProductService.getDashboardStats();
            res.json(stats);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getProductTypes(req, res) {
        try {
            const types = await ProductService.getDistinctProductTypes();
            res.json(types);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getProductsByCategory(req, res) {
        try {
            const products = await ProductService.getProductsByCategory(req.params.category);
            res.json(products);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getProductById(req, res) {
        try {
            const product = await ProductService.getProductById(req.params.id);
            if (!product) {
                return res.status(404).json({ error: 'Product not found' });
            }
            res.json(product);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async createProduct(req, res) {
        try {
            console.log('Create Product Request Body:', req.body); // Debug log
            const productData = req.body;
            if (req.file) {
                // Store relative path: /uploads/products/filename.jpg
                productData.image_url = `/uploads/products/${req.file.filename}`;
            }
            const newProduct = await ProductService.createProduct(productData);
            res.status(201).json(newProduct);
        } catch (err) {
            console.error('Create Product Error:', err);
            res.status(400).json({ error: err.message });
        }
    }

    static async updateProduct(req, res) {
        try {
            const productData = req.body;
            if (req.file) {
                productData.image_url = `${req.protocol}://${req.get('host')}/uploads/products/${req.file.filename}`;
            }
            const updatedProduct = await ProductService.updateProduct(req.params.id, productData);
            res.json(updatedProduct);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static async deleteProduct(req, res) {
        try {
            await ProductService.deleteProduct(req.params.id);
            res.json({ message: 'Product deleted' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = ProductController;
