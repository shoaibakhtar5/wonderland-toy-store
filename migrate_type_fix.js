const db = require('./backend/database/db');

async function migrate() {
    try {
        console.log('Starting migration...');
        await db.query(`ALTER TABLE products MODIFY COLUMN type VARCHAR(100) NOT NULL DEFAULT 'generic'`);
        console.log('Column "type" successfully modified to VARCHAR(100).');

        // Double check the schema
        const [rows] = await db.query('DESCRIBE products');
        console.log('Updated Schema:', JSON.stringify(rows, null, 2));

        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err);
        process.exit(1);
    }
}

migrate();
