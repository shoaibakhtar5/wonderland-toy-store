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

// Favorites
export const getFavorites = () => api.get('/favorites');
export const addFavorite = (productId) => api.post('/favorites', { productId });
export const removeFavorite = (productId) => api.delete(`/favorites/${productId}`);

// Users (Admin)
export const getCustomers = () => api.get('/users');

// Orders
export const createOrder = (orderData) => api.post('/orders', orderData);

export default api;
