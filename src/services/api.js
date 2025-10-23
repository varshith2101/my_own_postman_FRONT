import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiService = {
  // Send API request
  sendRequest: async (requestData) => {
    const response = await axios.post(`${API_URL}/request`, requestData);
    return response.data;
  },

  // Get history
  getHistory: async () => {
    const response = await axios.get(`${API_URL}/history`);
    return response.data;
  },

  // Delete history item
  deleteHistory: async (id) => {
    const response = await axios.delete(`${API_URL}/history/${id}`);
    return response.data;
  },

  // Clear all history
  clearHistory: async () => {
    const response = await axios.delete(`${API_URL}/history`);
    return response.data;
  },

  // Collections
  getCollections: async () => {
    const response = await axios.get(`${API_URL}/collections`);
    return response.data;
  },

  createCollection: async (collectionData) => {
    const response = await axios.post(`${API_URL}/collections`, collectionData);
    return response.data;
  },

  updateCollection: async (id, collectionData) => {
    const response = await axios.put(`${API_URL}/collections/${id}`, collectionData);
    return response.data;
  },

  deleteCollection: async (id) => {
    const response = await axios.delete(`${API_URL}/collections/${id}`);
    return response.data;
  }
};