import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useDashboardStore = create((set) => ({
  employeeDashboard: null,
  managerDashboard: null,
  loading: false,
  error: null,

  fetchEmployeeDashboard: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/dashboard/employee`);
      set({ employeeDashboard: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch dashboard';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  fetchManagerDashboard: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/dashboard/manager`);
      set({ managerDashboard: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch dashboard';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },
}));

export default useDashboardStore;

