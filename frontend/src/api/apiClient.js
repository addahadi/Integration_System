import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env?.VITE_API_URL || 'https://api.yourdomain.com',
  headers: { 'Content-Type': 'application/json' }
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject({ isCancelled: true });
    return Promise.reject(error.response?.data || { messageKey: 'ERROR_NETWORK_FAILURE', fields: null });
  }
);

export default apiClient;