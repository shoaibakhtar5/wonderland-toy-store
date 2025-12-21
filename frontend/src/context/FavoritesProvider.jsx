import React, { useState, useEffect } from 'react';
import { getFavorites, addFavorite as apiAddFavorite, removeFavorite as apiRemoveFavorite } from '../services/api';
import { useAuth } from './AuthContext.js';
import { useAlert } from './AlertContext';
import { FavoritesContext } from './FavoritesContext.js';

export const FavoritesProvider = ({ children }) => {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            fetchFavorites();
        } else {
            setFavorites([]);
        }
    }, [user]);

    const fetchFavorites = async () => {
        setLoading(true);
        try {
            const res = await getFavorites();
            setFavorites(res.data);
        } catch (err) {
            console.error('Failed to fetch favorites', err);
        } finally {
            setLoading(false);
        }
    };

    const addFavorite = async (product) => {
        if (!user) {
            showAlert(
                'Login Required',
                'Please log in to add items to your favorites.',
                'info',
                () => window.location.href = '/login',
                'Login'
            );
            return;
        }
        try {
            setFavorites((prev) => [...prev, { ...product, favorited_at: new Date() }]);
            await apiAddFavorite(product.id);
        } catch (err) {
            console.error('Failed to add favorite', err);
            fetchFavorites();
        }
    };

    const removeFavorite = async (productId) => {
        try {
            setFavorites((prev) => prev.filter(p => p.id !== productId));
            await apiRemoveFavorite(productId);
        } catch (err) {
            console.error('Failed to remove favorite', err);
            fetchFavorites();
        }
    };

    const isFavorite = (productId) => {
        return favorites.some(p => p.id === productId);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite, loading }}>
            {children}
        </FavoritesContext.Provider>
    );
};
