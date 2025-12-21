const { ElectronicToy, PlushToy, BoardGame, EducationalToy, GenericToy } = require('./ToyTypes');

/**
 * Factory Pattern Implementation
 * Creates instances of products based on type.
 */
class ToyFactory {
    static createToy(type, data) {
        const { name, price, stock, description, extraAttributes, ...discountData } = data;

        switch (type) {
            case 'electronic':
                return new ElectronicToy(name, price, stock, description, extraAttributes, discountData);
            case 'plush':
                return new PlushToy(name, price, stock, description, extraAttributes, discountData);
            case 'board_game':
                return new BoardGame(name, price, stock, description, extraAttributes, discountData);
            case 'educational':
                return new EducationalToy(name, price, stock, description, extraAttributes, discountData);
            default:
                // For 'other', 'generic', or any custom type, use GenericToy
                return new GenericToy(name, price, stock, description, type, extraAttributes, discountData);
        }
    }
}

module.exports = ToyFactory;
