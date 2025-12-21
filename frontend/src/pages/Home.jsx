import React, { useEffect, useState } from 'react';
import { getProducts, getActiveAnnouncements } from '../services/api';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Baby, Brain, Gamepad2, Box } from 'lucide-react';
import AnnouncementBanner from '../components/AnnouncementBanner';

const collections = [
    {
        id: 1,
        name: 'Electronic Toys',
        icon: '🤖',
        emoji: Zap,
        color: 'bg-blue-500',
        lightColor: 'bg-blue-50',
        desc: 'Robots, Gadgets & More'
    },
    {
        id: 2,
        name: 'Plush Toys',
        icon: '🧸',
        emoji: Baby,
        color: 'bg-pink-500',
        lightColor: 'bg-pink-50',
        desc: 'Soft & Cuddly Friends'
    },
    {
        id: 4,
        name: 'Educational Toys',
        icon: '🎓',
        emoji: Brain,
        color: 'bg-green-500',
        lightColor: 'bg-green-50',
        desc: 'Learn & Play'
    },
    {
        id: 3,
        name: 'Board Games',
        icon: '🎲',
        emoji: Gamepad2,
        color: 'bg-purple-500',
        lightColor: 'bg-purple-50',
        desc: 'Fun for the Whole Family'
    },
    {
        id: 5,
        name: 'All Others',
        icon: '🎁',
        emoji: Box,
        color: 'bg-orange-500',
        lightColor: 'bg-orange-50',
        desc: 'Miscellaneous Fun'
    },
];

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [announcements, setAnnouncements] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
        fetchAnnouncements();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await getProducts();
            // Show only first 8 products on home page
            setProducts(res.data.slice(0, 8));
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchAnnouncements = async () => {
        try {
            const res = await getActiveAnnouncements();
            setAnnouncements(res.data);
        } catch (error) {
            console.error('Error fetching announcements:', error);
        }
    };

    const scrollToCollections = () => {
        document.getElementById('collections-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="animate-bounce text-4xl">🧸</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background pb-12">
            {/* Announcement Banner */}
            <AnnouncementBanner announcements={announcements} />

            {/* Hero Section */}
            <section className="relative px-6 py-20 mb-12 bg-white rounded-b-[3rem] shadow-soft overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-6"
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-100 rounded-full mb-6">
                            <Sparkles className="w-5 h-5 text-yellow-600" />
                            <span className="text-yellow-800 font-bold">Welcome to Wonderland!</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-gray-800 mb-6">
                            Where Magic Meets Play ✨
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">
                            Discover amazing toys that spark imagination and bring joy to every child's day!
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button onClick={() => navigate('/shop')} className="btn btn-primary flex items-center justify-center gap-2 text-lg">
                            Shop Now <ArrowRight className="w-6 h-6" />
                        </button>
                        <button onClick={scrollToCollections} className="btn btn-secondary text-lg">
                            Browse Collections
                        </button>
                    </motion.div>
                </div>

                {/* Decorative Bubbles */}
                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full blur-xl" />
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-200 rounded-full blur-xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-100 rounded-full blur-3xl -z-10" />
            </section>

            {/* Collections Section */}
            <section id="collections-section" className="max-w-7xl mx-auto px-6 mb-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-black text-gray-800 mb-3">Shop by Collection 🎨</h2>
                    <p className="text-gray-600 font-medium text-lg">Find the perfect toy for every adventure</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {collections.map((collection, index) => (
                        <motion.div
                            key={collection.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => navigate(`/collections/${collection.id}`)}
                            className="group cursor-pointer"
                        >
                            <div className="bg-white rounded-3xl p-6 shadow-soft border-2 border-transparent hover:border-primary/20 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                                {/* Icon Circle */}
                                <div className={`w-20 h-20 ${collection.lightColor} rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                                    <span className="text-4xl">{collection.icon}</span>
                                </div>

                                {/* Collection Info */}
                                <h3 className="text-lg font-black text-gray-800 mb-2 text-center">{collection.name}</h3>
                                <p className="text-sm text-gray-500 font-medium text-center">{collection.desc}</p>

                                {/* Hover Indicator */}
                                <div className={`mt-4 h-1 ${collection.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform`} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Products Section */}
            <section id="product-grid" className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-text mb-2">Featured Toys 🌟</h2>
                        <p className="text-gray-500">Handpicked favorites just for you!</p>
                    </div>
                    <button onClick={() => navigate('/shop')} className="text-primary hover:text-accent font-bold text-lg hover:underline">
                        View All
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
