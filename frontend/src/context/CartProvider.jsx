import React, { useState, useEffect } from 'react';
import { useAlert } from './AlertContext.js';
import { CartContext } from './CartContext.js';

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { showAlert } = useAlert();

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            try {
                setCart(JSON.parse(storedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
                localStorage.removeItem('cart');
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        const finalPrice = product.isSaleActive ? product.discountedPrice : product.price;

        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1, finalPrice } : item
                );
            }
            return [...prev, { ...product, finalPrice, quantity: 1 }];
        });
        showAlert('Added to Cart', `${product.name} has been added to your cart at ${product.isSaleActive ? 'sale price!' : 'regular price.'}`, 'success');
        setIsCartOpen(true);
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + (Number(item.finalPrice || item.price) * item.quantity), 0).toFixed(2);
    };

    const getCartSubtotal = () => {
        return cart.reduce((total, item) => total + (Number(item.price) * item.quantity), 0).toFixed(2);
    };

    const getCartSavings = () => {
        const subtotal = Number(getCartSubtotal());
        const total = Number(getCartTotal());
        return (subtotal - total).toFixed(2);
    };

    return (
        <CartContext.Provider value={{
            cart, addToCart, removeFromCart, clearCart,
            getCartTotal, getCartSubtotal, getCartSavings,
            isCartOpen, openCart, closeCart
        }}>
            {children}
        </CartContext.Provider>
    );
};
