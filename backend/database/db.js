const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

class Database {
    constructor() {
        if (!Database.instance) {
            this.pool = mysql.createPool({
                host: process.env.DB_HOST || 'localhost',
                user: process.env.DB_USER || 'root',
                password: process.env.DB_PASSWORD || '',
                database: 'wonderland_toys',
                waitForConnections: true,
                connectionLimit: 10,
                queueLimit: 0
            });
            console.log('Database pool created (Singleton).');
            Database.instance = this;
        }
        return Database.instance;
    }

    getPool() {
        return this.pool;
    }
}

const db = new Database();
module.exports = db.getPool();
