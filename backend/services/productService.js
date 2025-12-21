const db = require('../database/db');
const ToyFactory = require('../models/ToyFactory');

class ProductService {

    // Get distinct product types for combobox dropdown
    static async getDistinctProductTypes() {
        const [rows] = await db.query('SELECT DISTINCT type FROM products ORDER BY type');
        return rows.map(row => row.type);
    }

    static calculateDiscountedPrice(product) {
        if (!product.is_discount_active) return product.price;

        const now = new Date();
        const start = product.sale_start_date ? new Date(product.sale_start_date) : null;
        const end = product.sale_end_date ? new Date(product.sale_end_date) : null;

        if (start && now < start) return product.price;
        if (end && now > end) return product.price;

        let discountedPrice = product.price;
        if (product.discount_type === 'PERCENTAGE') {
            discountedPrice = product.price * (1 - (product.discount_value / 100));
        } else if (product.discount_type === 'FIXED') {
            discountedPrice = product.price - product.discount_value;
        }

        return Math.max(0, discountedPrice);
    }

    static async getAllProducts() {
        const [rows] = await db.query('SELECT * FROM products');
        return rows.map(p => ({
            ...p,
            discountedPrice: this.calculateDiscountedPrice(p),
            isSaleActive: !!(p.is_discount_active && (!p.sale_start_date || new Date() >= new Date(p.sale_start_date)) && (!p.sale_end_date || new Date() <= new Date(p.sale_end_date)))
        }));
    }

    static async getProductById(id) {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        if (!rows[0]) return null;
        const p = rows[0];
        return {
            ...p,
            discountedPrice: this.calculateDiscountedPrice(p),
            isSaleActive: !!(p.is_discount_active && (!p.sale_start_date || new Date() >= new Date(p.sale_start_date)) && (!p.sale_end_date || new Date() <= new Date(p.sale_end_date)))
        };
    }

    static async createProduct(productData) {
        // Validate and normalize product type
        if (!productData.type || productData.type.trim().length === 0) {
            throw new Error('Product type is required');
        }
        if (productData.type.length > 100) {
            throw new Error('Product type must be 100 characters or less');
        }

        // Normalize: trim and capitalize first letter
        const normalizedType = productData.type.trim().toLowerCase();
        productData.type = normalizedType;

        // Factory Pattern usage
        const toy = ToyFactory.createToy(productData.type, productData);

        // Ensure category_id is set correctly. If not provided, try to map from type.
        let categoryId = productData.category_id;
        if (!categoryId) {
            const [catRows] = await db.query('SELECT id FROM categories WHERE name LIKE ?', [`%${productData.type}%`]); // Simplified matching
            // Better matching map:
            const typeToCategoryMap = {
                'electronic': 'Electronics',
                'plush': 'Plush Toys',
                'board_game': 'Board Games',
                'educational': 'Educational',
                'generic': 'Other',
                'other': 'Other'
            };
            const catName = typeToCategoryMap[productData.type] || 'Other';
            const [cats] = await db.query('SELECT id FROM categories WHERE name = ?', [catName]);
            categoryId = cats.length > 0 ? cats[0].id : (cats.length === 0 && catName === 'Other' ? (await db.query("SELECT id FROM categories WHERE name = 'Other'"))[0][0].id : 5); // More robust fallback
        }

        // Save to DB
        const result = await db.query(
            'INSERT INTO products (name, description, price, stock, category_id, type, image_url, extra_attributes, discount_type, discount_value, is_discount_active, sale_start_date, sale_end_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                toy.name, toy.description, toy.price, toy.stock, categoryId, productData.type, productData.image_url, JSON.stringify(toy.extraAttributes),
                productData.discount_type || 'PERCENTAGE',
                productData.discount_value || 0,
                productData.is_discount_active === 'true' || productData.is_discount_active === true,
                productData.sale_start_date || null,
                productData.sale_end_date || null
            ]
        );
        return { id: result[0].insertId, ...productData };
    }

    static async updateProduct(id, productData) {
        // Validate and normalize product type if provided
        if (productData.type) {
            if (productData.type.trim().length === 0) {
                throw new Error('Product type cannot be empty');
            }
            if (productData.type.length > 100) {
                throw new Error('Product type must be 100 characters or less');
            }
            productData.type = productData.type.trim().toLowerCase();
        }

        await db.query(
            'UPDATE products SET name=?, description=?, price=?, stock=?, category_id=?, type=?, image_url=?, discount_type=?, discount_value=?, is_discount_active=?, sale_start_date=?, sale_end_date=? WHERE id=?',
            [
                productData.name, productData.description, productData.price, productData.stock, productData.category_id, productData.type, productData.image_url,
                productData.discount_type,
                productData.discount_value,
                productData.is_discount_active === 'true' || productData.is_discount_active === true,
                productData.sale_start_date || null,
                productData.sale_end_date || null,
                id
            ]
        );
        return { id, ...productData };
    }

    static async deleteProduct(id) {
        await db.query('DELETE FROM products WHERE id = ?', [id]);
    }

    // New Method for Dashboard Stats
    // New Method for Dashboard Stats
    static async getDashboardStats() {
        const [productCount] = await db.query('SELECT COUNT(*) as count FROM products');
        const [lowStock] = await db.query('SELECT COUNT(*) as count FROM products WHERE stock < 5 AND stock > 0');

        // Calculate Revenue
        const [revenue] = await db.query('SELECT SUM(total_price) as total FROM orders');

        // Calculate Inventory Value
        const [inventoryValue] = await db.query('SELECT SUM(price * stock) as total FROM products');

        return {
            totalProducts: productCount[0].count,
            lowStock: lowStock[0].count,
            revenue: revenue[0].total || 0,
            inventoryValue: inventoryValue[0].total || 0
        };
    }

    static async getProductsByCategory(categoryName) {
        // Try to find category by name (loose match) or match type enum
        // For simplicity, we'll try to match the category name in the categories table
        // URL param might be 'electronics', DB has 'Electronics'
        const [categories] = await db.query('SELECT id FROM categories WHERE name LIKE ?', [`%${categoryName}%`]);

        if (categories.length > 0) {
            const categoryId = categories[0].id;
            const [rows] = await db.query('SELECT * FROM products WHERE category_id = ?', [categoryId]);
            return rows.map(p => ({
                ...p,
                discountedPrice: this.calculateDiscountedPrice(p),
                isSaleActive: !!(p.is_discount_active && (!p.sale_start_date || new Date() >= new Date(p.sale_start_date)) && (!p.sale_end_date || new Date() <= new Date(p.sale_end_date)))
            }));
        } else {
            // Fallback: try matching the 'type' column directly
            const [rows] = await db.query('SELECT * FROM products WHERE type = ?', [categoryName.toLowerCase()]);
            return rows.map(p => ({
                ...p,
                discountedPrice: this.calculateDiscountedPrice(p),
                isSaleActive: !!(p.is_discount_active && (!p.sale_start_date || new Date() >= new Date(p.sale_start_date)) && (!p.sale_end_date || new Date() <= new Date(p.sale_end_date)))
            }));
        }
    }
}

module.exports = ProductService;
