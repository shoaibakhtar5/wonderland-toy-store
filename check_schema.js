const db = require('./backend/database/db');

async function checkSchema() {
    try {
        const [rows] = await db.query('DESCRIBE products');
        console.log('Schema for products table:');
        console.table(rows);
        process.exit(0);
    } catch (err) {
        console.error('Failed to describe table:', err);
        process.exit(1);
    }
}

checkSchema();
