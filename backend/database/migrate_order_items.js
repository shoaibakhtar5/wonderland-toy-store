const mysql = require('mysql2/promise');
require('dotenv').config({ path: '../.env' });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: 'wonderland_toys'
};

async function migrate() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to database.');

        const columns = [
            "ADD COLUMN original_price DECIMAL(10, 2) NOT NULL DEFAULT 0",
            "ADD COLUMN discount_amount DECIMAL(10, 2) NOT NULL DEFAULT 0"
        ];

        for (const col of columns) {
            try {
                await connection.query(`ALTER TABLE order_items ${col}`);
                console.log(`Added column to order_items: ${col}`);
            } catch (err) {
                if (err.errno === 1060) {
                    console.log(`Column already exists in order_items, skipping: ${col.split(' ')[2]}`);
                } else {
                    throw err;
                }
            }
        }

        console.log('Migration completed successfully.');
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        if (connection) await connection.end();
    }
}

migrate();
