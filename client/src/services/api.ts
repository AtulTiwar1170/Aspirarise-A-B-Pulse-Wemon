import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to include JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 1. Silent cancellation
    if (axios.isCancel(error) || error.name === 'AbortError') {
      return Promise.reject(error);
    }

    // 2. Handle unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      return Promise.reject(error);
    }

    // 3. Global toast for other errors
    const message = error.response?.data?.message || error.message || 'A neural linkage error occurred';
    window.dispatchEvent(new CustomEvent('app:toast', {
      detail: { message: `Engine Error: ${message}`, type: 'error' }
    }));

    return Promise.reject(error);
  }
);

export default api;
