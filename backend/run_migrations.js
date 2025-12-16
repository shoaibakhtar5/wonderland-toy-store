const db = require('./database/db');

async function run() {
    try {
        console.log("Running migrations...");
        const columns = [
            "ADD COLUMN shipping_name VARCHAR(255)",
            "ADD COLUMN shipping_address TEXT",
            "ADD COLUMN shipping_city VARCHAR(100)",
            "ADD COLUMN shipping_zip VARCHAR(20)",
            "ADD COLUMN shipping_phone VARCHAR(20)"
        ];

        for (const col of columns) {
            try {
                await db.query(`ALTER TABLE orders ${col}`);
                console.log(`Executed: ${col}`);
            } catch (err) {
                if (err.code === 'ER_DUP_FIELDNAME') {
                    console.log(`Column exists: ${col}`); // Ignored
                } else {
                    console.error(`Error adding column (${col}):`, err.message);
                }
            }
        }
        console.log("Migrations complete.");
        process.exit(0);
    } catch (err) {
        console.error("Migration failed:", err);
        process.exit(1);
    }
}

run();
