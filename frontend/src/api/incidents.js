import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const incidentAPI = {
  list: (params = {}) => {
    const clean = Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v !== '' && v != null)
    );
    return API.get('/incidents/', { params: clean });
  },
  get: (id) => API.get(`/incidents/${id}/`),
  create: (data) => API.post('/incidents/', data),
  update: (id, data) => API.patch(`/incidents/${id}/`, data),
};