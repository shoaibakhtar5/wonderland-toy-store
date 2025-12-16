import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductsByCategory } from '../services/api';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, Box } from 'lucide-react';
import { motion } from 'framer-motion';

const CollectionDetails = () => {
    const { category } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Map slug to display name
    const categoryNames = {
        electronic: 'Electronic Toys',
        plush: 'Plush Toys',
        board_game: 'Board Games',
        educational: 'Educational',
        generic: 'Generic'
    };

    const displayName = categoryNames[category] || category;

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await getProductsByCategory(category);
                setProducts(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [category]);

    return (
        <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <button
                    onClick={() => navigate('/collections')}
                    className="flex items-center gap-2 text-gray-500 font-bold hover:text-primary mb-8 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" /> Back to Collections
                </button>

                <div className="mb-12 animate-in slide-in-from-left-4">
                    <h1 className="text-4xl font-black text-gray-800 capitalize">{displayName}</h1>
                    <p className="text-gray-500 font-medium mt-1">Found {products.length} products</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
                    </div>
                ) : (
                    <>
                        {products.length === 0 ? (
                            <div className="text-center py-20 bg-white rounded-3xl shadow-soft">
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Box className="w-8 h-8 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">No products found</h3>
                                <p className="text-gray-500">This collection is empty right now.</p>
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                            >
                                {products.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </motion.div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default CollectionDetails;
