import axios from 'axios';

// Prefer configured base URL, then localhost fallback, then same-origin
const getApiBaseUrl = () => {
  const envUrl = process.env.REACT_APP_API_BASE_URL;
  if (envUrl && envUrl.trim()) return envUrl.replace(/\/$/, '');

  // Default dev server
  const localhost = 'http://localhost:5002/api';

  // In case we are served behind a reverse proxy that rewrites to /api
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    const sameOrigin = `${window.location.origin.replace(/\/$/, '')}/api`;
    // Heuristic: if running on localhost but not port 5002, prefer backend port
    if (window.location.hostname === 'localhost' && window.location.port !== '5002') {
      return localhost;
    }
    return sameOrigin;
  }

  return localhost;
};

const API_BASE_URL = getApiBaseUrl();

const api = {
  // Products
  getProducts: () => axios.get(`${API_BASE_URL}/products`),
  getProduct: (id) => axios.get(`${API_BASE_URL}/products/${id}`),

  // Cart
  getCart: () => axios.get(`${API_BASE_URL}/cart`),
  addToCart: (productId, qty) => axios.post(`${API_BASE_URL}/cart`, { productId, qty }),
  removeFromCart: (id) => axios.delete(`${API_BASE_URL}/cart/${id}`),

  // Checkout
  checkout: (data) => axios.post(`${API_BASE_URL}/checkout`, data)
};

export default api;

