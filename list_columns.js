const db = require('./backend/database/db');

async function listColumns() {
    try {
        const [rows] = await db.query('SHOW COLUMNS FROM products');
        console.log(rows.map(c => c.Field).join(', '));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

listColumns();
