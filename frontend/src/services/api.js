import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL
});

// Add a request interceptor to include the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // Corrected backticks
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const login = (email, password) => api.post('/auth/login', { email, password });
export const register = (data) => api.post('/auth/register', data);
export const getProducts = () => api.get('/products');
export const getProductById = (id) => api.get(`/products/${id}`);
export const getStats = () => api.get('/products/stats');
export const createProduct = (data) => api.post('/products', data);

export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const getProductsByCategory = (category) => api.get(`/products/category/${category}`);
export const getCollections = () => api.get('/collections');
export const getCollectionById = (id) => api.get(`/collections/${id}`);
export const getProductsByCollectionId = (id) => api.get(`/collections/${id}/products`);
export const getProductTypes = () => api.get('/products/types');

// Favorites
export const getFavorites = () => api.get('/favorites');
export const addFavorite = (productId) => api.post('/favorites', { productId });
export const removeFavorite = (productId) => api.delete(`/favorites/${productId}`);

// Users (Admin)
export const getCustomers = () => api.get('/users');

// Orders
export const createOrder = (orderData) => api.post('/orders', orderData);

// Announcements
export const getAnnouncements = () => api.get('/announcements');
export const getActiveAnnouncements = () => api.get('/announcements/active');
export const createAnnouncement = (data) => api.post('/announcements', data);
export const updateAnnouncement = (id, data) => api.put(`/announcements/${id}`, data);
export const deleteAnnouncement = (id) => api.delete(`/announcements/${id}`);
export const toggleAnnouncement = (id) => api.patch(`/announcements/${id}/toggle`);

// Discounts
export const applyBulkDiscount = (productIds, discountData) => api.post('/admin/bulk-sales/apply', { productIds, discountData });
export const getActiveDiscounts = () => api.get('/admin/bulk-sales');
export const removeBulkDiscount = (productIds) => api.delete('/admin/bulk-sales/remove', { data: { productIds } });

export default api;
