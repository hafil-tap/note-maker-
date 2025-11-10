// smartnotes-client/src/utils/api.js (Updated for Vite)
import axios from 'axios';

const api = axios.create({
    // Use VITE_API_BASE_URL for Vite environment
    baseURL: import.meta.env.VITE_API_BASE_URL, 
});

// Interceptor to attach the JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
});

export default api;
