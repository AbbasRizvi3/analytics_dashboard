import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // 5 second timeout
});

export const fetchKPIs = async (filters) => {
  try {
    const response = await api.get('/kpis', {
      params: {
        startDate: filters.startDate,
        endDate: filters.endDate,
        _t: Date.now() // Add timestamp to prevent caching
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching KPIs:', error);
    throw error;
  }
};

export const fetchRevenueOverTime = async (filters) => {
  try {
    const response = await api.get('/revenue/over-time', {
      params: {
        startDate: filters.startDate,
        endDate: filters.endDate,
        breakdown: filters.breakdownBy === 'time' ? 'weekly' : 'weekly',
        _t: Date.now() // Add timestamp to prevent caching
      }
    });
    // Handle the response format: { value: [...], Count: 5 }
    return response.data.value || response.data || [];
  } catch (error) {
    console.error('Error fetching revenue over time:', error);
    throw error;
  }
};

export const fetchProducts = async (filters) => {
  try {
    const response = await api.get('/products', {
      params: {
        startDate: filters.startDate,
        endDate: filters.endDate,
        _t: Date.now() // Add timestamp to prevent caching
      }
    });
    // Handle the response format: { value: [...], Count: 5 }
    return response.data.value || response.data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const fetchMarketingChannels = async (filters) => {
  try {
    const response = await api.get('/marketing', {
      params: {
        startDate: filters.startDate,
        endDate: filters.endDate,
        _t: Date.now() // Add timestamp to prevent caching
      }
    });
    // Handle the response format: { value: [...], Count: 5 }
    return response.data.value || response.data || [];
  } catch (error) {
    console.error('Error fetching marketing channels:', error);
    throw error;
  }
};

export const fetchStates = async (filters) => {
  try {
    const response = await api.get('/states', {
      params: {
        startDate: filters.startDate,
        endDate: filters.endDate,
        _t: Date.now() // Add timestamp to prevent caching
      }
    });
    // Handle the response format: { value: [...], Count: 5 }
    return response.data.value || response.data || [];
  } catch (error) {
    console.error('Error fetching states:', error);
    throw error;
  }
};

export const fetchDevices = async (filters) => {
  try {
    const response = await api.get('/devices', {
      params: {
        startDate: filters.startDate,
        endDate: filters.endDate,
        _t: Date.now() // Add timestamp to prevent caching
      }
    });
    // Handle the response format: { value: [...], Count: 5 }
    return response.data.value || response.data || [];
  } catch (error) {
    console.error('Error fetching devices:', error);
    throw error;
  }
};
