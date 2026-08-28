import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';
const API_ROOT_URL = 'http://localhost:8000';

export const detectStain = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post(`${API_BASE_URL}/detect`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const fetchHistory = async () => {
  const response = await axios.get(`${API_BASE_URL}/history`);
  return response.data;
};

export const deleteHistoryItem = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/history/${id}`);
  return response.data;
};

export const checkHealth = async () => {
  const response = await axios.get(`${API_ROOT_URL}/health`);
  return response.data;
};
