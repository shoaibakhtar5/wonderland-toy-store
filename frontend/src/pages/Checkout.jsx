import React, { useState } from 'react';
import { useCart } from '../context/CartContext.js';
import { useAuth } from '../context/AuthContext.js';
import { useAlert } from '../context/AlertContext.js';
import { createOrder } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cart, getCartTotal, getCartSubtotal, getCartSavings, clearCart } = useCart();
    const { user, loading: authLoading } = useAuth();
    const { showAlert } = useAlert();
    const navigate = useNavigate();

    const [shipping, setShipping] = useState({
        name: user?.name || '',
        address: '',
        city: '',
        zip: '',
        phone: ''
    });

    const [loading, setLoading] = useState(false);

    // Redirect if not logged in
    React.useEffect(() => {
        if (!authLoading && !user) {
            showAlert(
                'Login Required',
                'Please log in to complete your checkout.',
                'info',
                () => navigate('/login'),
                'Login Now'
            );
            // Fallback navigation if they close the modal without clicking action
            // Actually, ModalAlert doesn't force action unless configured. 
            // Better to show the content strictly or return early.
        }
    }, [authLoading, user, navigate, showAlert]);

    if (authLoading) return <div className="p-12 text-center font-bold text-gray-400">Loading...</div>;

    if (!user) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4">
                <h2 className="text-3xl font-black text-gray-800 mb-2">Login Required 🔒</h2>
                <p className="text-gray-500 mb-6">Please log in to place your order.</p>
                <button onClick={() => navigate('/login')} className="btn btn-primary">Login / Register</button>
            </div>
        );
    }

    const handleChange = (e) => {
        setShipping({ ...shipping, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const orderData = {
            items: cart,
            total: getCartTotal(),
            shippingDetails: shipping
        };

        try {
            await createOrder(orderData);
            clearCart();
            showAlert('Order Placed!', 'Your order has been placed successfully.', 'success');
            navigate('/'); // Navigate home or to an order success page
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) {
                showAlert('Session Expired', 'Please log in again.', 'error', () => navigate('/login'), 'Login');
            } else {
                showAlert('Order Failed', err.response?.data?.error || 'Something went wrong.', 'error');
            }
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4">
                <h2 className="text-3xl font-black text-gray-800 mb-2">Your Cart is Empty 🛒</h2>
                <p className="text-gray-500 mb-6">Add some toys before checking out!</p>
                <button onClick={() => navigate('/shop')} className="btn btn-primary">Go to Shop</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Left Column: Shipping Form */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white p-8 rounded-3xl shadow-soft border-2 border-white"
                >
                    <button onClick={() => navigate('/cart')} className="flex items-center text-gray-400 hover:text-primary mb-6 transition-colors font-bold text-sm">
                        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Cart
                    </button>

                    <h2 className="text-3xl font-black text-gray-800 mb-2">Shipping Details</h2>
                    <p className="text-gray-500 font-medium mb-8">Where should we send your toys?</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={shipping.name}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="Santa Claus"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                            <input
                                type="text"
                                name="address"
                                value={shipping.address}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="123 Toy Lane"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={shipping.city}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                    placeholder="North Pole"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">ZIP Code</label>
                                <input
                                    type="text"
                                    name="zip"
                                    value={shipping.zip}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                    placeholder="00000"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={shipping.phone}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="(555) 123-4567"
                            />
                        </div>

                        <div className="pt-6">
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg transition-transform active:scale-95 ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-blue-600 shadow-blue-200'}`}
                            >
                                {loading ? 'Processing...' : `Pay $${getCartTotal()}`}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs text-gray-400 font-bold">
                        <div className="flex flex-col items-center gap-2">
                            <ShieldCheck className="w-6 h-6 text-green-500" />
                            <span>Secure Payment</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Truck className="w-6 h-6 text-blue-500" />
                            <span>Fast Delivery</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <CreditCard className="w-6 h-6 text-purple-500" />
                            <span>Encrypted Data</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Order Summary */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="bg-gray-50 p-8 rounded-3xl border-2 border-dashed border-gray-200">
                        <h3 className="text-xl font-black text-gray-800 mb-6">Order Summary</h3>

                        <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                            {cart.map((item) => (
                                <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                                    <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                                        {item.image_url && (
                                            <img
                                                src={item.image_url.startsWith('http') ? item.image_url : `http://localhost:5000${item.image_url}`}
                                                alt={item.name}
                                                className="w-full h-full object-contain"
                                            />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{item.name}</h4>
                                        <p className="text-gray-500 text-xs mt-1">Qty: {item.quantity}</p>
                                    </div>
                                    <div className="text-right">
                                        {item.isSaleActive ? (
                                            <>
                                                <p className="text-[10px] text-gray-400 line-through font-bold">${item.price}</p>
                                                <p className="font-black text-secondary">${(item.finalPrice * item.quantity).toFixed(2)}</p>
                                            </>
                                        ) : (
                                            <p className="font-black text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t-2 border-gray-200 space-y-3">
                            <div className="flex justify-between text-gray-500 font-medium text-sm">
                                <span>Subtotal</span>
                                <span>${getCartSubtotal()}</span>
                            </div>
                            {Number(getCartSavings()) > 0 && (
                                <div className="flex justify-between text-secondary font-bold text-sm">
                                    <span>Savings</span>
                                    <span>-${getCartSavings()}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-gray-500 font-medium text-sm">
                                <span>Shipping</span>
                                <span className="text-green-500 font-bold">Free</span>
                            </div>
                            <div className="flex justify-between text-2xl font-black text-gray-800 pt-4 border-t border-gray-100 mt-4">
                                <span>Total</span>
                                <span className="text-primary">${getCartTotal()}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default Checkout;
