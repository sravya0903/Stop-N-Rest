import axios from 'axios';

const api = axios.create({
  // All auth endpoints live under /auth
  baseURL: 'http://localhost:8081/auth',
});

// Attach JWT to every request (if present)
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
