import axios from 'axios';
import { API_ENDPOINTS } from './config';

const API_URL = API_ENDPOINTS.users.prefix;

export const register = async (data: { username: string; password: string; role?: string; name: string; email: string }) => {
  const res = await axios.post(API_ENDPOINTS.users.register, data);
  return res.data;
};

export const login = async (data: { username: string; password: string }) => {
  const res = await axios.post(API_ENDPOINTS.users.login, data);
  // Giả sử backend trả về { token, ...user }
  if (res.data.token) {
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data));
    localStorage.setItem('role', res.data.role);
  }
  return res.data;
};

export const logout = async () => {
  // Nếu có API backend cho logout (ví dụ: xóa refresh token), gọi ở đây
  // await axios.post(API_ENDPOINTS.users.logout);
  localStorage.removeItem('user');
  localStorage.removeItem('role');
  localStorage.removeItem('token');
};
// Lấy toàn bộ user (admin)
export const fetchAllUsers = async () => {
  const res = await axios.get(`${API_URL}/all`);
  return res.data;
};

// Admin cập nhật user (role, level, title)
export const updateUserByAdmin = async (id: number, data: { role?: string; level?: string; title?: string }) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};
