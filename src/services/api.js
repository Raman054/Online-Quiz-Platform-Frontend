import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

/* ================= USER API ================= */

export const registerUser = (userData) => {
  return api.post("/users/register", userData);
};

/* ================= QUESTION API (FIXED) ================= */

// ✅ Add Question (matches @PostMapping("/add"))
export const addQuestion = (data) => {
  return api.post("/add", data);
};

// ✅ Get all Questions (matches @GetMapping("/questions"))
export const getQuestions = () => {
  return api.get("/questions");
};

export default api;
