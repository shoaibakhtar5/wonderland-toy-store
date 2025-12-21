/**
 * Abstract Class Product
 * Demonstrates Abstraction and Encapsulation
 */
class Product {
    constructor(name, price, stock, description, type, discountData = {}) {
        if (new.target === Product) {
            throw new TypeError("Cannot construct Abstract instances directly");
        }
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.description = description;
        this.type = type;

        // Discount details
        this.discountType = discountData.discount_type || 'PERCENTAGE';
        this.discountValue = discountData.discount_value || 0;
        this.isDiscountActive = discountData.is_discount_active || false;
        this.saleStartDate = discountData.sale_start_date || null;
        this.saleEndDate = discountData.sale_end_date || null;

        // Encapsulation: extra attributes will be managed by subclasses or specialized methods
        this.extraAttributes = {};
    }

    getDetails() {
        return {
            name: this.name,
            price: this.price,
            stock: this.stock,
            description: this.description,
            type: this.type,
            discountType: this.discountType,
            discountValue: this.discountValue,
            isDiscountActive: this.isDiscountActive,
            saleStartDate: this.saleStartDate,
            saleEndDate: this.saleEndDate,
            ...this.extraAttributes
        };
    }

    setExtraAttributes(attributes) {
        this.extraAttributes = attributes;
    }
}

module.exports = Product;
