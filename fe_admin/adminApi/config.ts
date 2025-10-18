import axios from 'axios';

// Backend API URL lấy từ biến môi trường .env
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
export const BACKEND_URL = API_BASE_URL;

// List tất cả endpoint chi tiết, có prefix rõ ràng
export const API_ENDPOINTS = {
  users: {
    prefix: `${API_BASE_URL}/api/users`,
    register: `${API_BASE_URL}/api/users/register`,
    login: `${API_BASE_URL}/api/users/login`,
    logout: `${API_BASE_URL}/api/users/logout`,
    profile: `${API_BASE_URL}/api/users/profile`,
  },
  courses: {
    prefix: `${API_BASE_URL}/api/courses`,
    
    list: `${API_BASE_URL}/api/courses`,
    detail: (id: string) => `${API_BASE_URL}/api/courses/${id}`,
    create: `${API_BASE_URL}/api/courses`,
    update: (id: string) => `${API_BASE_URL}/api/courses/${id}`,
    delete: (id: string) => `${API_BASE_URL}/api/courses/${id}`,
  },
  lessons: {
    prefix: `${API_BASE_URL}/api/lessons`,
    content: (id: string) => `${API_BASE_URL}/api/lessons/${id}/content`,
  },
  news: {
    prefix: `${API_BASE_URL}/api/news`,
    list: `${API_BASE_URL}/api/news`,
    detail: (id: number) => `${API_BASE_URL}/api/news/${id}`,
    create: `${API_BASE_URL}/api/news`,
    update: (id: number) => `${API_BASE_URL}/api/news/${id}`,
    delete: (id: number) => `${API_BASE_URL}/api/news/${id}`,
  },
  upload: {
    lessonFile: `${API_BASE_URL}/api/upload/lesson-file`,
  },
  packages: {
    prefix: `${API_BASE_URL}/api/packages`,
    list: `${API_BASE_URL}/api/packages`,
    detail: (id: number) => `${API_BASE_URL}/api/packages/${id}`,
    create: `${API_BASE_URL}/api/packages`,
    update: (id: number) => `${API_BASE_URL}/api/packages/${id}`,
    delete: (id: number) => `${API_BASE_URL}/api/packages/${id}`,
  },
};

// Thiết lập interceptor để tự động gửi token cho các request cần xác thực
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      if (config.headers) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);