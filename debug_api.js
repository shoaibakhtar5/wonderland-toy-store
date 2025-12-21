const db = require('./backend/database/db');

async function debugAPI() {
    try {
        const categoryId = 2; // Plush Toys
        const [collRes] = await db.query('SELECT * FROM categories WHERE id = ?', [categoryId]);
        console.log('Category Fetch Result:', collRes);

        const [prodRes] = await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            JOIN categories c ON p.category_id = c.id 
            WHERE p.category_id = ?
        `, [categoryId]);
        console.log('Products Fetch Result Count:', prodRes.length);
        console.log('First Product (if any):', prodRes[0]);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

debugAPI();
