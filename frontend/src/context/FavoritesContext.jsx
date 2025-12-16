import React, { createContext, useContext, useState, useEffect } from 'react';
import { getFavorites, addFavorite as apiAddFavorite, removeFavorite as apiRemoveFavorite } from '../services/api';
import { useAuth } from './AuthContext';
import { useAlert } from './AlertContext';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);

    // ... useEffect ...

    const addFavorite = async (product) => {
        if (!user) {
            showAlert(
                'Login Required',
                'Please log in to add items to your favorites.',
                'info',
                () => window.location.href = '/login', // Simple redirect for now, or use useNavigate if we refactor to allow it
                'Login'
            );
            return;
        }
        try {
            // Optimistic update
            setFavorites((prev) => [...prev, { ...product, favorited_at: new Date() }]);
            await apiAddFavorite(product.id);
            // Optionally refetch to be sure
        } catch (err) {
            console.error('Failed to add favorite', err);
            fetchFavorites(); // Revert on error
        }
    };

    const removeFavorite = async (productId) => {
        try {
            // Optimistic update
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
