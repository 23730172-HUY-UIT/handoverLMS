import axios from 'axios';
import { API_ENDPOINTS } from './config';

// API for lesson content
export async function fetchLessonContent(lessonId: string) {
  const res = await axios.get(API_ENDPOINTS.lessons.content(lessonId));
  return res.data;
}
