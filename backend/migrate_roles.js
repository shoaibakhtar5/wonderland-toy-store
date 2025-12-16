const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: 'wonderland_toys'
};

async function migrateRoles() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to database.');

        // Step 1: Expand ENUM to include new roles temporarily
        console.log('Expanding ENUM...');
        await connection.query(`
            ALTER TABLE users 
            MODIFY COLUMN role ENUM('admin', 'customer', 'full_admin', 'partial_admin') DEFAULT 'customer'
        `);

        // Step 2: Migrate existing 'admin' users to 'full_admin'
        console.log('Migrating existing admins...');
        const [result] = await connection.query(`
            UPDATE users SET role = 'full_admin' WHERE role = 'admin'
        `);
        console.log(`Migrated ${result.affectedRows} users.`);

        // Step 3: Finalize ENUM (remove 'admin')
        console.log('Finalizing ENUM...');
        await connection.query(`
            ALTER TABLE users 
            MODIFY COLUMN role ENUM('full_admin', 'partial_admin', 'customer') DEFAULT 'customer'
        `);

        console.log('Role migration completed successfully.');

    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        if (connection) await connection.end();
    }
}

migrateRoles();
