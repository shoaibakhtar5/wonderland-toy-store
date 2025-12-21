const CollectionService = require('../services/collectionService');

class CollectionController {
    static async getAll(req, res) {
        try {
            const collections = await CollectionService.getAllCollections();
            res.json(collections);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getOne(req, res) {
        try {
            const collection = await CollectionService.getCollectionById(req.params.id);
            if (!collection) return res.status(404).json({ error: 'Collection not found' });
            res.json(collection);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getProducts(req, res) {
        try {
            const products = await CollectionService.getProductsByCollectionId(req.params.id);
            res.json(products);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = CollectionController;
