import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Gamepad2, Baby, Brain, Zap, Box } from 'lucide-react';
import { motion } from 'framer-motion';

const collections = [
    { id: 'electronic', name: 'Electronic Toys', icon: Zap, color: 'bg-blue-100 text-blue-600', desc: 'Robots, Gadgets & More' },
    { id: 'plush', name: 'Plush Toys', icon: Baby, color: 'bg-pink-100 text-pink-600', desc: 'Soft & Cuddly Friends' },
    { id: 'board_game', name: 'Board Games', icon: Gamepad2, color: 'bg-purple-100 text-purple-600', desc: 'Fun for the Whole Family' },
    { id: 'educational', name: 'Educational', icon: Brain, color: 'bg-green-100 text-green-600', desc: 'Learn & Play' },
    { id: 'generic', name: 'All Others', icon: Box, color: 'bg-orange-100 text-orange-600', desc: 'Miscellaneous Fun' },
];

const Collections = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-12 animate-in slide-in-from-left-4">
                    <div className="p-4 bg-yellow-100 rounded-2xl">
                        <Layers className="w-8 h-8 text-yellow-600" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-gray-800">Collections</h1>
                        <p className="text-gray-500 font-medium mt-1">Browse toys by category</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {collections.map((col, index) => (
                        <motion.div
                            key={col.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => navigate(`/collections/${col.id}`)}
                            className="bg-white p-8 rounded-3xl shadow-soft border-2 border-transparent hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${col.color}`}>
                                <col.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black text-gray-800 mb-2">{col.name}</h3>
                            <p className="text-gray-500 font-medium">{col.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Collections;
