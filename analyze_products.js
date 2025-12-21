const db = require('./backend/database/db');

async function analyzeDrafts() {
    try {
        const [rows] = await db.query(`
            SELECT p.id, p.name, p.type, p.category_id, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id
        `);
        console.log('Product mapping analysis:');
        console.table(rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

analyzeDrafts();
