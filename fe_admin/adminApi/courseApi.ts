import axios from 'axios';
import { API_ENDPOINTS } from './config';

// Xóa khóa học
export async function deleteCourse(courseId: string) {
  const res = await axios.delete(API_ENDPOINTS.courses.delete(courseId));
  return res.data;
}

// API for course-related requests
export async function fetchCourseDetail(courseId: string) {
  const res = await axios.get(API_ENDPOINTS.courses.detail(courseId));
  return res.data;
}

// Lấy danh sách tất cả khóa học
export async function fetchAllCourses() {
  const res = await axios.get(API_ENDPOINTS.courses.list);
  return res.data;
}

// Cập nhật khóa học
export async function updateCourse(courseId: string, data: any) {
  const res = await axios.put(API_ENDPOINTS.courses.update(courseId), data);
  console.log('đã gửi update');
  return res.data;
}

// Tạo mới khóa học
export async function createCourse(data: any) {
  const res = await axios.post(API_ENDPOINTS.courses.create, data);
  console.log('Đã tạo mới');
  return res.data;
}
