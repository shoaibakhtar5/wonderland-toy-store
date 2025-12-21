const express = require('express');
const router = express.Router();
const CollectionController = require('../controllers/collectionController');

router.get('/', CollectionController.getAll);
router.get('/:id', CollectionController.getOne);
router.get('/:id/products', CollectionController.getProducts);

module.exports = router;
