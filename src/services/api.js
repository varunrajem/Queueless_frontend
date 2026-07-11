const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Custom API client using fetch or axios.
 * Here we implement an Axios-like API using fetch to keep implementation clean,
 * or we can use the installed axios library. Since axios is installed, let's use it!
 */
import axios from 'axios';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add authorization token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiry or other errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Handle unauthorized errors (e.g. invalid/expired token)
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Redirect to login if user is currently on a protected page
        const currentPath = window.location.pathname;
        if (currentPath !== '/' && currentPath !== '/login' && currentPath !== '/register') {
          window.location.href = '/login?expired=true';
        }
      }
      return Promise.reject(error.response.data || { message: 'Server error occurred' });
    }
    return Promise.reject({ message: 'Network connection error. Is the server running?' });
  }
);

export default api;
