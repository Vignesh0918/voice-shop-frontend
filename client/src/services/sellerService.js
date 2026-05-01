import api from './api';

export const sellerService = {
  // Seller registration & profile
  register: (data) => api.post('/seller/register', data),
  getMe: () => api.get('/seller/me'),
  updateProfile: (data) => api.put('/seller/profile', data),

  // Seller products
  getProducts: () => api.get('/seller/products'),
  addProduct: (data) => api.post('/seller/products', data), // Form data handled by api.js or caller
  updateProduct: (id, data) => api.put(`/seller/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/seller/products/${id}`),

  // Seller orders
  getOrders: () => api.get('/seller/orders'),
  shipOrder: (id, trackingData) => api.put(`/seller/orders/${id}/ship`, trackingData),

  // Public seller routes
  getPublicSellers: () => api.get('/seller/public'),
  getPublicProfile: (id) => api.get(`/seller/public/${id}`),

  // Admin routes for sellers
  getAllSellers: () => api.get('/seller/all'),
  updateStatus: (id, status) => api.put(`/seller/${id}/status`, { status })
};
