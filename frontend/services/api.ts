import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const ClusterService = {
  getClusters: async () => {
    const response = await apiClient.get('/clusters');
    return response.data;
  },
  createCluster: async (data: any) => {
    const response = await apiClient.post('/clusters', data);
    return response.data;
  },
};

export const AuthService = {
  login: async (credentials: any) => {
    const response = await apiClient.post('/auth/login', credentials, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    return response.data;
  },
};
