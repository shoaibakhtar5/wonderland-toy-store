const db = require('./backend/database/db');

async function cleanup() {
    try {
        console.log('Starting collection data cleanup...');

        const typeToCategoryMap = {
            'plush': 2,        // Plush Toys
            'educational': 4,  // Educational
            'electronic': 1,   // Electronics
            'board_game': 3,   // Board Games
            'other': 5,        // Other
            'generic': 5       // Other
        };

        for (const [type, categoryId] of Object.entries(typeToCategoryMap)) {
            const [result] = await db.query(
                'UPDATE products SET category_id = ? WHERE type = ?',
                [categoryId, type]
            );
            console.log(`Updated ${result.affectedRows} products or type "${type}" to category ID ${categoryId}.`);
        }

        console.log('Cleanup complete.');
        process.exit(0);
    } catch (err) {
        console.error('Cleanup failed:', err);
        process.exit(1);
    }
}

cleanup();
