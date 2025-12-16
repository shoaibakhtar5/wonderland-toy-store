const db = require('../database/db');
const ToyFactory = require('../models/ToyFactory');

class ProductService {

    // ... existing content methods ...

    static async getAllProducts() {
        // Query to check stock and stuff
        const [rows] = await db.query('SELECT * FROM products');
        return rows;
    }

    static async getProductById(id) {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        return rows[0];
    }

    static async createProduct(productData) {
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
                'generic': 'Generic' // Fallback
            };
            const catName = typeToCategoryMap[productData.type] || 'Generic';
            const [cats] = await db.query('SELECT id FROM categories WHERE name = ?', [catName]);
            categoryId = cats.length > 0 ? cats[0].id : 5; // Default to Generic
        }

        // Save to DB
        const result = await db.query('INSERT INTO products (name, description, price, stock, category_id, type, image_url, extra_attributes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [toy.name, toy.description, toy.price, toy.stock, categoryId, productData.type, productData.image_url, JSON.stringify(toy.extraAttributes)]
        );
        return { id: result[0].insertId, ...productData };
    }

    static async updateProduct(id, productData) {
        await db.query('UPDATE products SET name=?, description=?, price=?, stock=?, type=?, image_url=? WHERE id=?',
            [productData.name, productData.description, productData.price, productData.stock, productData.type, productData.image_url, id]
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
            return rows;
        } else {
            // Fallback: try matching the 'type' column directly
            const [rows] = await db.query('SELECT * FROM products WHERE type = ?', [categoryName.toLowerCase()]);
            return rows;
        }
    }
}

module.exports = ProductService;
