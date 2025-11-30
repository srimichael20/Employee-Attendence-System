import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useAuthStore = create((set, get) => {
  // Initialize from localStorage
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  return {
    user,
    token,
    loading: false,
    error: null,

    login: async (email, password) => {
      set({ loading: true, error: null });
      try {
        const response = await axios.post(`${API_URL}/auth/login`, { email, password });
        const { token, ...userData } = response.data;
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        set({ user: userData, token, loading: false });
        return { success: true };
      } catch (error) {
        const message = error.response?.data?.message || 'Login failed';
        set({ error: message, loading: false });
        return { success: false, error: message };
      }
    },

    register: async (name, email, password, department) => {
      set({ loading: true, error: null });
      try {
        const response = await axios.post(`${API_URL}/auth/register`, {
          name,
          email,
          password,
          department,
        });
        const { token, ...userData } = response.data;
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        set({ user: userData, token, loading: false });
        return { success: true };
      } catch (error) {
        const message = error.response?.data?.message || 'Registration failed';
        set({ error: message, loading: false });
        return { success: false, error: message };
      }
    },

    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      delete axios.defaults.headers.common['Authorization'];
      set({ user: null, token: null });
    },

    fetchUser: async () => {
      set({ loading: true });
      try {
        const response = await axios.get(`${API_URL}/auth/me`);
        set({ user: response.data, loading: false });
        return { success: true };
      } catch (error) {
        get().logout();
        set({ loading: false });
        return { success: false };
      }
    },
  };
});

export default useAuthStore;

