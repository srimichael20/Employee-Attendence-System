import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useAttendanceStore = create((set) => ({
  todayStatus: null,
  attendanceHistory: [],
  monthlySummary: null,
  allAttendance: [],
  teamSummary: [],
  todayStatusAll: [],
  loading: false,
  error: null,

  fetchTodayStatus: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/attendance/today`);
      set({ todayStatus: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch today status';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  checkIn: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/attendance/checkin`);
      await useAttendanceStore.getState().fetchTodayStatus();
      set({ loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Check-in failed';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  checkOut: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/attendance/checkout`);
      await useAttendanceStore.getState().fetchTodayStatus();
      set({ loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Check-out failed';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  fetchHistory: async (month, year) => {
    set({ loading: true, error: null });
    try {
      const params = {};
      if (month) params.month = month;
      if (year) params.year = year;
      const response = await axios.get(`${API_URL}/attendance/my-history`, { params });
      set({ attendanceHistory: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch history';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  fetchMonthlySummary: async (month, year) => {
    set({ loading: true, error: null });
    try {
      const params = {};
      if (month) params.month = month;
      if (year) params.year = year;
      const response = await axios.get(`${API_URL}/attendance/my-summary`, { params });
      set({ monthlySummary: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch summary';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  fetchAllAttendance: async (filters = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/attendance/all`, { params: filters });
      set({ allAttendance: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch attendance';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  fetchTeamSummary: async (month, year) => {
    set({ loading: true, error: null });
    try {
      const params = {};
      if (month) params.month = month;
      if (year) params.year = year;
      const response = await axios.get(`${API_URL}/attendance/summary`, { params });
      set({ teamSummary: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch team summary';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  fetchTodayStatusAll: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/attendance/today-status`);
      set({ todayStatusAll: response.data, loading: false });
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch today status';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  exportCSV: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters);
      const response = await axios.get(`${API_URL}/attendance/export?${params}`, {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'attendance-export.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Export failed';
      set({ error: message });
      return { success: false, error: message };
    }
  },
}));

export default useAttendanceStore;

