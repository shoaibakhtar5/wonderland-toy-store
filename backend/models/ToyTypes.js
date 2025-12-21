const Product = require('./Product');

class ElectronicToy extends Product {
    constructor(name, price, stock, description, extraAttributes, discountData) {
        super(name, price, stock, description, 'electronic', discountData);
        this.setExtraAttributes(extraAttributes); // e.g., { battery: 'AA', voltage: '5V' }
    }
}

class PlushToy extends Product {
    constructor(name, price, stock, description, extraAttributes, discountData) {
        super(name, price, stock, description, 'plush', discountData);
        this.setExtraAttributes(extraAttributes); // e.g., { material: 'Cotton', washable: true }
    }
}

class BoardGame extends Product {
    constructor(name, price, stock, description, extraAttributes, discountData) {
        super(name, price, stock, description, 'board_game', discountData);
        this.setExtraAttributes(extraAttributes); // e.g., { players: '2-4', age_rating: '10+' }
    }
}

class EducationalToy extends Product {
    constructor(name, price, stock, description, extraAttributes, discountData) {
        super(name, price, stock, description, 'educational', discountData);
        this.setExtraAttributes(extraAttributes); // e.g., { subject: 'Math', skill_level: 'Beginner' }
    }
}

class GenericToy extends Product {
    constructor(name, price, stock, description, type, extraAttributes, discountData) {
        super(name, price, stock, description, type || 'generic', discountData);
        this.setExtraAttributes(extraAttributes || {});
    }
}

module.exports = { ElectronicToy, PlushToy, BoardGame, EducationalToy, GenericToy };
