const db = require('./backend/database/db');

async function checkCategoriesSchema() {
    try {
        const [rows] = await db.query('DESCRIBE categories');
        console.log('Schema for categories table:');
        console.table(rows);
        const [data] = await db.query('SELECT * FROM categories');
        console.log('Data in categories table:');
        console.table(data);
        process.exit(0);
    } catch (err) {
        console.error('Failed to describe table:', err);
        process.exit(1);
    }
}

checkCategoriesSchema();
