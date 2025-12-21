import React from 'react';
import { useCart } from '../context/CartContext.js';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const {
        cart, removeFromCart, getCartTotal, getCartSubtotal, getCartSavings,
        isCartOpen, closeCart, clearCart
    } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (cart.length === 0) return;
        closeCart();
        navigate('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0f172a] border-l border-white/10 z-50 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary" /> Shopping Cart
                            </h2>
                            <button onClick={closeCart} className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {cart.length === 0 ? (
                                <div className="text-center text-gray-500 mt-20">
                                    <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                    <p>Your cart is empty.</p>
                                    <button onClick={closeCart} className="mt-4 text-primary font-medium hover:underline">Start Shopping</button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                        <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center text-2xl overflow-hidden border border-white/5">
                                            {/* Image or Placeholder */}
                                            {item.image_url ? (
                                                <img
                                                    src={item.image_url.startsWith('http') ? item.image_url : `http://localhost:5000${item.image_url}`}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span>{item.type === 'electronic' ? '🤖' : '🎁'}</span>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-white line-clamp-1">{item.name}</h3>
                                            <p className="text-sm text-gray-400 capitalize">{item.type}</p>
                                            <div className="flex justify-between items-center mt-2">
                                                <div className="flex flex-col">
                                                    {item.isSaleActive ? (
                                                        <>
                                                            <span className="text-[10px] text-gray-500 line-through font-bold">${item.price}</span>
                                                            <span className="text-primary font-bold">${item.finalPrice}</span>
                                                        </>
                                                    ) : (
                                                        <span className="text-primary font-bold">${item.price}</span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-gray-400 font-bold bg-white/5 px-2 py-1 rounded-md">Qty: {item.quantity}</div>
                                            </div>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-400 p-2 h-fit">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-black/40 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400">Subtotal</span>
                                    <span className="text-gray-300 font-bold">${getCartSubtotal()}</span>
                                </div>
                                {Number(getCartSavings()) > 0 && (
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-secondary font-bold">Discount</span>
                                        <span className="text-secondary font-black">-${getCartSavings()}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center pt-3 border-t border-white/5">
                                    <span className="text-white font-bold">Total</span>
                                    <span className="text-2xl font-black text-primary">${getCartTotal()}</span>
                                </div>
                                <button onClick={handleCheckout} className="btn btn-primary w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20">
                                    Checkout Now <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
