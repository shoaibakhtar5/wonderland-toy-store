import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';
import { useCart } from '../context/CartContext.js';
import { ShoppingBag, Menu, User, LogOut, X, Sparkles, Heart } from 'lucide-react';

const Navbar = () => {
    const { user, logoutUser } = useAuth();
    const { openCart, cart } = useCart();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl shadow-soft px-6 py-3 flex justify-between items-center border border-white">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-primary/10 p-2 rounded-xl group-hover:scale-110 transition-transform">
                        <Sparkles className="w-6 h-6 text-primary filled" />
                    </div>
                    <span className="text-2xl font-black text-gray-800 tracking-tight">
                        Wonder<span className="text-primary">land</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-gray-600 hover:text-primary font-bold transition-colors">Home</Link>
                    <Link to="/shop" className="text-gray-600 hover:text-primary font-bold transition-colors">Shop</Link>
                    <Link to="/collections" className="text-gray-600 hover:text-primary font-bold transition-colors">Collections</Link>

                    <div className="flex items-center gap-2">
                        <Link to="/favorites" className="relative group p-2">
                            <Heart className="w-6 h-6 text-gray-600 group-hover:text-red-500 transition-colors" />
                        </Link>

                        <button onClick={openCart} className="relative group p-2">
                            <ShoppingBag className="w-6 h-6 text-gray-600 group-hover:text-primary transition-colors" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                                    {totalItems}
                                </span>
                            )}
                        </button>
                    </div>

                    {user ? (
                        <div className="flex items-center gap-4 pl-4 border-l border-gray-100">
                            <span className="text-sm font-bold text-gray-700 hidden lg:block">Hi, {user.name}!</span>
                            <Link to="/my-orders" className="text-sm font-bold text-gray-600 hover:text-primary transition-colors">
                                My Orders
                            </Link>
                            {user.role === 'customer' && (
                                <Link to="/settings" className="text-sm font-bold text-gray-600 hover:text-primary transition-colors">
                                    Settings
                                </Link>
                            )}
                            {['admin', 'full_admin', 'partial_admin'].includes(user.role) && (
                                <Link to="/admin" className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg hover:bg-primary hover:text-white transition-colors">
                                    Admin
                                </Link>
                            )}
                            <button onClick={handleLogout} className="text-gray-400 hover:text-red-500">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-gray-600 font-bold hover:text-primary">Login</Link>
                            <Link to="/register" className="btn btn-primary py-2 px-5 text-sm shadow-none">Register</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700">
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="absolute top-20 left-6 right-6 bg-white rounded-2xl shadow-xl p-6 md:hidden animate-in slide-in-from-top-4 z-40">
                    <div className="flex flex-col gap-4">
                        <Link to="/" className="text-gray-700 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link to="/shop" className="text-gray-700 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                        <Link to="/collections" className="text-gray-700 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>Collections</Link>
                        <Link to="/favorites" className="text-gray-700 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>My Favorites</Link>
                        <button onClick={() => { openCart(); setIsMenuOpen(false); }} className="text-gray-700 font-bold text-lg text-left">My Cart ({totalItems})</button>
                        <div className="h-px bg-gray-100 my-2"></div>
                        {user ? (
                            <>
                                <div className="text-gray-500 text-sm font-medium">Signed in as {user.name}</div>
                                <Link to="/my-orders" className="text-gray-700 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>My Orders</Link>
                                {user.role === 'customer' && (
                                    <Link to="/settings" className="text-gray-700 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>Settings</Link>
                                )}
                                <button onClick={handleLogout} className="text-red-500 font-bold text-left">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-center w-full py-3 rounded-xl bg-gray-50 text-gray-700 font-bold" onClick={() => setIsMenuOpen(false)}>Login</Link>
                                <Link to="/register" className="text-center w-full py-3 rounded-xl bg-primary text-white font-bold" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
