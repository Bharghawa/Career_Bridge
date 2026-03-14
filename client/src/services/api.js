import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

const token = localStorage.getItem('cb_token');
if (token && token !== 'demo') {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default api;
