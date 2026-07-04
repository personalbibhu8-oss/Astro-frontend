import axios from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:8080/api',
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('astra_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  signup: (data) => client.post('/auth/signup', data),
  login: (data) => client.post('/auth/login', data),
};

export const horoscopeApi = {
  saveBirthDetails: (data) => client.post('/horoscope/birth-details', data),
  getToday: (category = 'general') => client.get(`/horoscope/today?category=${category}`),
  getHistory: () => client.get('/horoscope/history'),
};

export default client;
