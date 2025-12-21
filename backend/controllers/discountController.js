const DiscountService = require('../services/discountService');

class DiscountController {
    static async applyBulk(req, res) {
        try {
            const { productIds, discountData } = req.body;
            if (!productIds || !discountData) {
                return res.status(400).json({ error: 'Missing productIds or discountData' });
            }
            const result = await DiscountService.applyBulkDiscount(productIds, discountData);
            res.status(200).json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getActive(req, res) {
        try {
            const result = await DiscountService.getActiveDiscounts();
            res.status(200).json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async removeBulk(req, res) {
        try {
            const { productIds } = req.body;
            if (!productIds) {
                return res.status(400).json({ error: 'Missing productIds' });
            }
            const result = await DiscountService.removeBulkDiscount(productIds);
            res.status(200).json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = DiscountController;
