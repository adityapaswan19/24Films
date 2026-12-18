import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('24films_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const TMDB_IMG = {
  poster: (path) => {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
      return path;
    }
    return `https://image.tmdb.org/t/p/w500${path}`;
  },
  backdrop: (path) => (path ? `https://image.tmdb.org/t/p/original${path}` : null),
};

export default api;
