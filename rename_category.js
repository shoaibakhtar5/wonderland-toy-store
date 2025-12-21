const db = require('./backend/database/db');
async function run() {
    try {
        await db.query("UPDATE categories SET name = 'Other' WHERE name = 'Generic'");
        console.log('Category renamed successfully');
    } catch (err) {
        console.error('Error renaming category:', err);
        process.exit(1);
    } finally {
        process.exit();
    }
}
run();
