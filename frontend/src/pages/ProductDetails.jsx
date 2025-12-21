import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext.js';
import { ShoppingCart, ArrowLeft, Star, Heart, Share2, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);

    // Hardcoded Base URL for Demo - in real prod use env var
    const API_BASE_URL = 'http://localhost:5000';

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const res = await getProductById(id);
            setProduct(res.data);
        } catch (error) {
            console.error('Failed to load product', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-[#f0f9ff]">
            <div className="animate-bounce text-4xl">🧸</div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f0f9ff]">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found 😕</h2>
            <button onClick={() => navigate('/')} className="btn btn-primary">Go Back Home</button>
        </div>
    );

    // Construct Image URL - Handles both relative and absolute for backward compatibility
    const imageUrl = product.image_url
        ? (product.image_url.startsWith('http') ? product.image_url : `${API_BASE_URL}${product.image_url}`)
        : null;

    return (
        <div className="min-h-screen bg-[#f0f9ff] py-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-500 font-bold hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="w-5 h-5" /> Back to Shop
                </button>

                <div className="bg-white rounded-[2rem] shadow-soft border-2 border-white p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Image Section */}
                    <div className="space-y-4">
                        <div className="bg-gray-50 rounded-3xl p-8 border-2 border-gray-100 flex items-center justify-center h-[400px] relative overflow-hidden group">
                            {imageUrl ? (
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    src={imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
                                />
                            ) : (
                                <div className="text-9xl">🎁</div>
                            )}

                            <div className="absolute top-4 right-4 flex flex-col gap-3">
                                <button className="p-3 bg-white rounded-full shadow-md text-gray-400 hover:text-red-500 transition-colors">
                                    <Heart className="w-6 h-6" />
                                </button>
                                <button className="p-3 bg-white rounded-full shadow-md text-gray-400 hover:text-blue-500 transition-colors">
                                    <Share2 className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Product Info Section */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary uppercase tracking-wider">
                                {product.type}
                            </span>
                            {product.isSaleActive && (
                                <span className="px-3 py-1 rounded-full text-xs font-black bg-secondary text-yellow-900 uppercase tracking-wider animate-pulse border border-yellow-400">
                                    {product.discount_type === 'PERCENTAGE' ? `${Math.round(product.discount_value)}% OFF` : `Rs. ${Math.round(product.discount_value)} OFF`}
                                </span>
                            )}
                            {product.stock > 0 && product.stock < 5 && !product.isSaleActive && (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 uppercase tracking-wider">
                                    Low Stock
                                </span>
                            )}
                        </div>

                        <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-4 lh-tight">{product.name}</h1>

                        <div className="flex items-center gap-2 mb-6">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-current" />
                                ))}
                            </div>
                            <span className="text-gray-400 font-bold text-sm">(4.8 Reviews)</span>
                        </div>

                        <p className="text-gray-500 text-lg leading-relaxed mb-8">
                            {product.description}
                        </p>

                        <div className="flex items-center justify-between mb-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <div>
                                <p className="text-sm text-gray-400 font-bold mb-1">Price</p>
                                {product.isSaleActive ? (
                                    <div className="flex flex-col">
                                        <span className="text-sm text-gray-400 line-through font-bold">${product.price}</span>
                                        <p className="text-3xl font-black text-secondary">${product.discountedPrice}</p>
                                    </div>
                                ) : (
                                    <p className="text-3xl font-black text-gray-800">${product.price}</p>
                                )}
                            </div>
                            <div className="h-10 w-[2px] bg-gray-200"></div>
                            <div>
                                <p className="text-sm text-gray-400 font-bold mb-1">Status</p>
                                <p className={`text-lg font-bold ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {product.stock > 0 ? 'In Stock' : 'Sold Out'}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={() => addToCart(product)}
                                disabled={product.stock === 0}
                                className="flex-1 btn btn-primary py-4 text-lg flex items-center justify-center gap-3 shadow-xl shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ShoppingCart className="w-6 h-6" />
                                Add to Cart
                            </button>
                        </div>

                        {/* Extra Trust Badges */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50/50">
                                <Truck className="w-5 h-5 text-primary" />
                                <span className="text-sm font-bold text-gray-600">Fast Delivery</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50/50">
                                <ShieldCheck className="w-5 h-5 text-green-500" />
                                <span className="text-sm font-bold text-gray-600">Official Warranty</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
