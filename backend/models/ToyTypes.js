const Product = require('./Product');

class ElectronicToy extends Product {
    constructor(name, price, stock, description, extraAttributes) {
        super(name, price, stock, description, 'electronic');
        this.setExtraAttributes(extraAttributes); // e.g., { battery: 'AA', voltage: '5V' }
    }
}

class PlushToy extends Product {
    constructor(name, price, stock, description, extraAttributes) {
        super(name, price, stock, description, 'plush');
        this.setExtraAttributes(extraAttributes); // e.g., { material: 'Cotton', washable: true }
    }
}

class BoardGame extends Product {
    constructor(name, price, stock, description, extraAttributes) {
        super(name, price, stock, description, 'board_game');
        this.setExtraAttributes(extraAttributes); // e.g., { players: '2-4', age_rating: '10+' }
    }
}

class EducationalToy extends Product {
    constructor(name, price, stock, description, extraAttributes) {
        super(name, price, stock, description, 'educational');
        this.setExtraAttributes(extraAttributes); // e.g., { subject: 'Math', skill_level: 'Beginner' }
    }
}

module.exports = { ElectronicToy, PlushToy, BoardGame, EducationalToy };
