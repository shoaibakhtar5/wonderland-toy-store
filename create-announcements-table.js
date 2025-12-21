// Quick script to create announcements table
const mysql = require('mysql2/promise');
require('dotenv').config();

async function createAnnouncementsTable() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'wonderland_toys'
    });

    try {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS announcements (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                is_active BOOLEAN DEFAULT true,
                start_date DATETIME,
                end_date DATETIME,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Announcements table created successfully!');
    } catch (error) {
        console.error('❌ Error creating table:', error.message);
    } finally {
        await connection.end();
    }
}

createAnnouncementsTable();
