import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para agregar token a las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Auth endpoints
export const authAPI = {
  login: (username, password) => {
    const params = new URLSearchParams()
    params.append('username', username)
    params.append('password', password)
    // Force the correct content type for OAuth2 token requests
    return api.post('/oauth/login', params, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
  },
}

// Phrases endpoints
export const phrasesAPI = {
  getAll: () => api.get('/phrases/'),
  getById: (id) => api.get(`/phrases/${id}`),
  create: (phrase) => api.post('/phrases/', phrase),
  update: (id, phrase) => api.put(`/phrases/${id}`, phrase),
  delete: (id) => api.delete(`/phrases/${id}`),
}

// Users endpoints
export const usersAPI = {
  register: (userData) => api.post('/users/', userData),
}

export default api
