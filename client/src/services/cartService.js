import api from './api';

export const cartService = {
  getCart: async () => {
    const res = await api.get('/cart');
    return res.data;
  },

  addToCart: async (data) => {
    const res = await api.post('/cart/add', data);
    return res.data;
  },

  updateCartItem: async (data) => {
    const res = await api.put('/cart/update', data);
    return res.data;
  },

  removeFromCart: async (itemId) => {
    const res = await api.delete(`/cart/remove/${itemId}`);
    return res.data;
  },
};
