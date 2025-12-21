import React from 'react';
import { useFavorites } from '../context/FavoritesContext.js';
import { useCart } from '../context/CartContext.js';
import { ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const navigate = useNavigate();
    const isOutOfStock = product.stock === 0;
    const liked = isFavorite(product.id);

    // Hardcoded Base URL (in production this should be in .env)
    const API_BASE_URL = 'http://localhost:5000';

    // Handle Image Source: If relative, prepend Base URL. If absolute (legacy), use as is.
    const imageUrl = product.image_url
        ? (product.image_url.startsWith('http') ? product.image_url : `${API_BASE_URL}${product.image_url}`)
        : null;

    const toggleFavorite = (e) => {
        e.stopPropagation();
        if (liked) removeFavorite(product.id);
        else addFavorite(product);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => navigate(`/product/${product.id}`)}
            className="group relative bg-white rounded-3xl overflow-hidden border-2 border-transparent hover:border-primary/20 transition-all duration-300 shadow-soft hover:shadow-xl hover:-translate-y-1 cursor-pointer"
        >
            {/* Image Placeholder */}
            <div className="h-64 bg-gray-50 w-full relative flex items-center justify-center p-8 group-hover:bg-primary/5 transition-colors">
                <button
                    onClick={toggleFavorite}
                    className="absolute top-4 left-4 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-all z-10"
                >
                    <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>

                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-full object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'block';
                        }}
                    />
                ) : null}

                {/* Fallback (Hidden by default if image loads) */}
                <div className="text-7xl absolute" style={{ display: imageUrl ? 'none' : 'block' }}>
                    {product.type === 'electronic' ? '🤖' :
                        product.type === 'plush' ? '🧸' :
                            product.type === 'board_game' ? '🎲' : '🎁'}
                </div>

                {/* Badges */}
                {isOutOfStock && (
                    <span className="absolute top-4 right-4 bg-red-100 text-red-500 border-2 border-red-200 text-xs font-bold px-3 py-1 rounded-full">
                        Sold Out
                    </span>
                )}
                {!isOutOfStock && product.isSaleActive && (
                    <span className="absolute top-4 right-4 bg-secondary text-yellow-900 border-2 border-yellow-400 text-[10px] font-black px-3 py-1 rounded-full shadow-sm animate-pulse">
                        {product.discount_type === 'PERCENTAGE' ? `${Math.round(product.discount_value)}% OFF` : `Rs. ${Math.round(product.discount_value)} OFF`}
                    </span>
                )}
                {!isOutOfStock && !product.isSaleActive && product.stock < 5 && (
                    <span className="absolute top-4 right-4 bg-yellow-100 text-yellow-600 border-2 border-yellow-200 text-xs font-bold px-3 py-1 rounded-full">
                        Low Stock
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="mb-2">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-md">
                        {product.type.replace('_', ' ')}
                    </span>
                </div>
                <h3 className="text-lg font-extrabold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2 h-10 leading-snug">{product.description}</p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div className="flex flex-col">
                        {product.isSaleActive ? (
                            <>
                                <span className="text-xs text-gray-400 line-through font-bold">${product.price}</span>
                                <span className="text-2xl font-black text-secondary">${product.discountedPrice}</span>
                            </>
                        ) : (
                            <span className="text-2xl font-black text-gray-800">${product.price}</span>
                        )}
                    </div>
                    <button
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent nav on add to cart
                            addToCart(product);
                        }}
                        disabled={isOutOfStock}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all ${isOutOfStock
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-secondary text-yellow-900 hover:bg-yellow-400 shadow-playful active:translate-y-0 active:shadow-none'
                            }`}
                    >
                        <ShoppingCart className="w-5 h-5" />
                        Add
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
