const { ElectronicToy, PlushToy, BoardGame, EducationalToy } = require('./ToyTypes');

/**
 * Factory Pattern Implementation
 * Creates instances of products based on type.
 */
class ToyFactory {
    static createToy(type, data) {
        const { name, price, stock, description, extraAttributes } = data;

        switch (type) {
            case 'electronic':
                return new ElectronicToy(name, price, stock, description, extraAttributes);
            case 'plush':
                return new PlushToy(name, price, stock, description, extraAttributes);
            case 'board_game':
                return new BoardGame(name, price, stock, description, extraAttributes);
            case 'educational':
                return new EducationalToy(name, price, stock, description, extraAttributes);
            default:
                throw new Error('Invalid toy type');
        }
    }
}

module.exports = ToyFactory;
