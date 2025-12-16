const mysql = require('mysql2/promise');
require('dotenv').config({ path: '../.env' });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
};

async function setupDatabase() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to MySQL server.');

        // Create Database
        await connection.query(`CREATE DATABASE IF NOT EXISTS wonderland_toys`);
        console.log('Database wonderland_toys created or exists.');

        await connection.changeUser({ database: 'wonderland_toys' });

        // Create Users Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                role ENUM('admin', 'customer') DEFAULT 'customer',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('Table users created.');

        // Create Categories Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS categories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL UNIQUE
            )
        `);
        console.log('Table categories created.');

        // Create Products Table
        // type column discriminates the specialized object (electronic, plush, etc.)
        // extra_attributes stores specific fields (battery_life, material, etc.) as JSON
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                stock INT DEFAULT 0,
                category_id INT,
                type ENUM('electronic', 'plush', 'board_game', 'educational', 'generic') DEFAULT 'generic',
                image_url VARCHAR(255),
                extra_attributes JSON, 
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
            )
        `);
        console.log('Table products created.');

        // Create Orders Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                total_price DECIMAL(10, 2) NOT NULL,
                status ENUM('pending', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);
        console.log('Table orders created.');

        // Create Order Items Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS order_items (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_id INT,
                product_id INT,
                quantity INT NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            )
        `);
        console.log('Table order_items created.');

        // Create Favorites Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS favorites(
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            product_id INT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE,
            UNIQUE KEY unique_user_product(user_id, product_id)
        )
            `);
        console.log('Table favorites created.');

        // Migration: Add Shipping Details to Orders (Safe migration)
        const shippingColumns = [
            "ADD COLUMN shipping_name VARCHAR(255)",
            "ADD COLUMN shipping_address TEXT",
            "ADD COLUMN shipping_city VARCHAR(100)",
            "ADD COLUMN shipping_zip VARCHAR(20)",
            "ADD COLUMN shipping_phone VARCHAR(20)"
        ];

        for (const col of shippingColumns) {
            try {
                await connection.query(`ALTER TABLE orders ${col}`);
                console.log(`Migrated orders table: ${col}`);
            } catch (err) {
                // Ignore duplicate column errors (code 1060)
                if (err.errno !== 1060) {
                    console.log(`Skipping migration for ${col}: ${err.message}`);
                }
            }
        }

        // Seed Categories if empty
        const [categories] = await connection.query('SELECT * FROM categories');
        if (categories.length === 0) {
            await connection.query(`
                INSERT INTO categories(name) VALUES
            ('Electronics'),
            ('Plush Toys'),
            ('Board Games'),
            ('Educational'),
            ('Generic')
                `);
            console.log('Categories seeded.');
        }

        console.log('Database setup completed successfully.');

    } catch (err) {
        console.error('Error setting up database:', err);
    } finally {
        if (connection) await connection.end();
    }
}

setupDatabase();
