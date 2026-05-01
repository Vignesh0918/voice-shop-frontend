import { create } from 'zustand';
import { cartService } from '../services/cartService';

// In-flight guard to prevent duplicate concurrent fetchCart calls
let _fetchCartPromise = null;

const useCartStore = create((set, get) => ({
  cart: null,
  items: [],
  loading: false,
  error: null,

  fetchCart: async () => {
    // If a fetch is already in-flight, return the existing promise
    if (_fetchCartPromise) return _fetchCartPromise;

    set({ loading: true });
    _fetchCartPromise = cartService
      .getCart()
      .then((res) => {
        set({ cart: res.data, items: res.data.items || [], loading: false });
      })
      .catch((err) => {
        set({ error: err.message, loading: false });
      })
      .finally(() => {
        _fetchCartPromise = null;
      });

    return _fetchCartPromise;
  },

  addToCart: async (productId, quantity = 1, size = '', color = '') => {
    set({ loading: true });
    try {
      const res = await cartService.addToCart({ productId, quantity, size, color });
      set({ cart: res.data, items: res.data.items || [], loading: false });
      return res;
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, loading: false });
      throw err;
    }
  },

  updateItem: async (productId, quantity) => {
    set({ loading: true });
    try {
      const res = await cartService.updateCartItem({ productId, quantity });
      set({ cart: res.data, items: res.data.items || [], loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  removeItem: async (itemId) => {
    set({ loading: true });
    try {
      const res = await cartService.removeFromCart(itemId);
      set({ cart: res.data, items: res.data.items || [], loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  getItemCount: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getTotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => {
      const price = item.product?.price || 0;
      return sum + price * item.quantity;
    }, 0);
  },

  clearCart: () => set({ cart: null, items: [], error: null }),
}));

export default useCartStore;
