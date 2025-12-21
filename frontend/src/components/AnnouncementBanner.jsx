import React, { useState, useEffect } from 'react';
import { X, Megaphone, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

/**
 * AnnouncementBanner Component
 * Modern Shopify-style announcement banner for public/customer home page
 * Features: Auto-rotate, dismissible, bright colors, optional CTA, no gradients
 */
const AnnouncementBanner = ({ announcements = [] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [dismissedIds, setDismissedIds] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Load dismissed announcements from localStorage
        const dismissed = JSON.parse(localStorage.getItem('dismissedAnnouncements') || '[]');
        setDismissedIds(dismissed);
    }, []);

    useEffect(() => {
        // Auto-rotate announcements every 6 seconds if multiple
        if (visibleAnnouncements.length > 1) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % visibleAnnouncements.length);
            }, 6000);
            return () => clearInterval(interval);
        }
    }, [announcements, dismissedIds]);

    const handleDismiss = (id) => {
        const newDismissed = [...dismissedIds, id];
        setDismissedIds(newDismissed);
        localStorage.setItem('dismissedAnnouncements', JSON.stringify(newDismissed));

        // Reset index if needed
        if (currentIndex >= visibleAnnouncements.length - 1) {
            setCurrentIndex(0);
        }
    };

    // Filter out dismissed announcements
    const visibleAnnouncements = announcements.filter(
        (announcement) => !dismissedIds.includes(announcement.id)
    );

    if (visibleAnnouncements.length === 0) {
        return null;
    }

    const currentAnnouncement = visibleAnnouncements[currentIndex];

    // Modern, child-friendly colors (no gradients) - Shopify style
    const colorSchemes = [
        {
            bg: 'bg-yellow-400',
            text: 'text-yellow-900',
            icon: 'text-yellow-700',
            button: 'bg-yellow-900 hover:bg-yellow-800 text-yellow-50'
        },
        {
            bg: 'bg-blue-400',
            text: 'text-blue-900',
            icon: 'text-blue-700',
            button: 'bg-blue-900 hover:bg-blue-800 text-blue-50'
        },
        {
            bg: 'bg-pink-400',
            text: 'text-pink-900',
            icon: 'text-pink-700',
            button: 'bg-pink-900 hover:bg-pink-800 text-pink-50'
        },
        {
            bg: 'bg-green-400',
            text: 'text-green-900',
            icon: 'text-green-700',
            button: 'bg-green-900 hover:bg-green-800 text-green-50'
        },
        {
            bg: 'bg-purple-400',
            text: 'text-purple-900',
            icon: 'text-purple-700',
            button: 'bg-purple-900 hover:bg-purple-800 text-purple-50'
        },
    ];

    const colorScheme = colorSchemes[currentIndex % colorSchemes.length];

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={currentAnnouncement.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`${colorScheme.bg} ${colorScheme.text} relative overflow-hidden`}
            >
                <div className="max-w-7xl mx-auto py-4 px-6">
                    <div className="flex items-center justify-between gap-6">
                        {/* Icon */}
                        <div className={`hidden sm:flex items-center justify-center ${colorScheme.icon} flex-shrink-0`}>
                            <Megaphone className="w-7 h-7" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center sm:text-left">
                            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                                <Sparkles className="w-5 h-5" />
                                <h3 className="font-black text-xl">{currentAnnouncement.title}</h3>
                            </div>
                            <p className="font-bold text-sm opacity-90 leading-relaxed">
                                {currentAnnouncement.message}
                            </p>
                        </div>

                        {/* CTA Button (Optional) */}
                        <button
                            onClick={() => navigate('/shop')}
                            className={`hidden md:flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm transition-all shadow-lg hover:shadow-xl ${colorScheme.button}`}
                        >
                            Shop Now
                            <ArrowRight className="w-4 h-4" />
                        </button>

                        {/* Dismiss Button */}
                        <button
                            onClick={() => handleDismiss(currentAnnouncement.id)}
                            className={`${colorScheme.icon} hover:opacity-70 transition-opacity p-2 rounded-full hover:bg-black/10 flex-shrink-0`}
                            aria-label="Dismiss announcement"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Pagination Dots */}
                    {visibleAnnouncements.length > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-3">
                            {visibleAnnouncements.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`h-2 rounded-full transition-all ${index === currentIndex
                                            ? 'bg-current w-8'
                                            : 'bg-current opacity-40 hover:opacity-70 w-2'
                                        }`}
                                    aria-label={`Go to announcement ${index + 1}`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Decorative Elements - Shopify Style */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
            </motion.div>
        </AnimatePresence>
    );
};

export default AnnouncementBanner;
