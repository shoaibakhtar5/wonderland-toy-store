import React from 'react';
import { useFavorites } from '../context/FavoritesContext.js';
import ProductCard from '../components/ProductCard';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Favorites = () => {
    const { favorites, loading } = useFavorites();

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-[#f8fafc]">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-8 animate-in slide-in-from-left-4">
                    <div className="p-4 bg-red-100 rounded-2xl">
                        <Heart className="w-8 h-8 text-red-500 fill-red-500" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-gray-800">My Favorites</h1>
                        <p className="text-gray-500 font-medium mt-1">
                            {favorites.length} {favorites.length === 1 ? 'item' : 'items'} saved for later
                        </p>
                    </div>
                </div>

                {favorites.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-soft border-2 border-white">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Heart className="w-10 h-10 text-gray-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No favorites yet</h2>
                        <p className="text-gray-500 mb-8">Start exploring and save the toys you love!</p>
                        <a href="/shop" className="btn btn-primary px-8 py-3 rounded-xl">Explore Shop</a>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {favorites.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
