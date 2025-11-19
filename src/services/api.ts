import axios from 'axios'

const API_BASE = 'https://cs2031-2025-2-hackathon-2-backend-production.up.railway.app/v1'

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to include token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tf_token')
  if (token && config.headers) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

export default api
