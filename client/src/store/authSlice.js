import { create } from 'zustand';
import { authService } from '../services/authService';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('voiceshop_user')) || null,
  token: localStorage.getItem('voiceshop_token') || null,
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const res = await authService.login(credentials);
      const { token, ...user } = res.data;
      localStorage.setItem('voiceshop_token', token);
      localStorage.setItem('voiceshop_user', JSON.stringify(user));
      set({ user, token, loading: false });
      return res;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      set({ error: message, loading: false });
      throw err;
    }
  },

  googleLogin: async (googleToken) => {
    set({ loading: true, error: null });
    try {
      const res = await authService.googleLogin(googleToken);
      const { token, ...user } = res.data;
      localStorage.setItem('voiceshop_token', token);
      localStorage.setItem('voiceshop_user', JSON.stringify(user));
      set({ user, token, loading: false });
      return res;
    } catch (err) {
      const message = err.response?.data?.message || 'Google Login failed';
      set({ error: message, loading: false });
      throw err;
    }
  },

  register: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await authService.register(data);
      const { token, ...user } = res.data;
      localStorage.setItem('voiceshop_token', token);
      localStorage.setItem('voiceshop_user', JSON.stringify(user));
      set({ user, token, loading: false });
      return res;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      set({ error: message, loading: false });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('voiceshop_token');
    localStorage.removeItem('voiceshop_user');
    set({ user: null, token: null, error: null });
  },

  fetchMe: async () => {
    try {
      const res = await authService.getMe();
      const user = res.data;
      localStorage.setItem('voiceshop_user', JSON.stringify(user));
      set({ user });
    } catch {
      // Token may be expired
      localStorage.removeItem('voiceshop_token');
      localStorage.removeItem('voiceshop_user');
      set({ user: null, token: null });
    }
  },

  updateProfile: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await authService.updateProfile(data);
      const user = res.data;
      localStorage.setItem('voiceshop_user', JSON.stringify(user));
      set({ user, loading: false });
      return res;
    } catch (err) {
      const message = err.response?.data?.message || 'Update failed';
      set({ error: message, loading: false });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
