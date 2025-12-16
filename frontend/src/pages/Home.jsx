import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // Add hook

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await getProducts();
            setProducts(res.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const scrollToProducts = () => {
        document.getElementById('product-grid').scrollIntoView({ behavior: 'smooth' });
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="animate-bounce text-4xl">🧸</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background pb-12">

            {/* Hero Section */}
            <section className="relative px-6 py-20 mb-12 bg-white rounded-b-[3rem] shadow-soft overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
                    {/* ... existing hero content ... */}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button onClick={scrollToProducts} className="btn btn-primary flex items-center justify-center gap-2 text-lg">
                            Start Exploring <ArrowRight className="w-6 h-6" />
                        </button>
                        <button onClick={() => navigate('/collections')} className="btn btn-secondary text-lg">
                            View Collections
                        </button>
                    </motion.div>
                </div>

                {/* Decorative Bubbles */}
                <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl" />
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl -z-10" />
            </section>

            {/* Product Grid */}
            <section id="product-grid" className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-text mb-2">New Arrivals 🚀</h2>
                        <p className="text-gray-500">Fresh from the toy factory!</p>
                    </div>
                    <button onClick={() => navigate('/shop')} className="text-primary hover:text-accent font-bold text-lg">View All</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <div key={product.id} className="animate-in fade-in zoom-in duration-500" style={{ animationDelay: `${index * 100}ms` }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
