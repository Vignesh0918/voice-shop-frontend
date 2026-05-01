import api from './api';

export const orderService = {
  placeOrder: async (data) => {
    const res = await api.post('/orders', data);
    return res.data;
  },

  getMyOrders: async () => {
    const res = await api.get('/orders/my');
    return res.data;
  },

  getAllOrders: async () => {
    const res = await api.get('/orders');
    return res.data;
  },

  updateOrderStatus: async (id, status) => {
    const res = await api.put(`/orders/${id}/status`, { status });
    return res.data;
  },
};
