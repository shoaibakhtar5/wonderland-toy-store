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
            "ADD COLUMN discount_type ENUM('PERCENTAGE', 'FIXED') DEFAULT 'PERCENTAGE'",
            "ADD COLUMN discount_value DECIMAL(10, 2) DEFAULT 0",
            "ADD COLUMN is_discount_active BOOLEAN DEFAULT false",
            "ADD COLUMN sale_start_date DATETIME",
            "ADD COLUMN sale_end_date DATETIME"
        ];

        for (const col of columns) {
            try {
                await connection.query(`ALTER TABLE products ${col}`);
                console.log(`Added column: ${col}`);
            } catch (err) {
                if (err.errno === 1060) {
                    console.log(`Column already exists, skipping: ${col.split(' ')[2]}`);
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
