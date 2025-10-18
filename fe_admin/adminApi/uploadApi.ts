import axios from 'axios';
import { API_ENDPOINTS } from './config';

// API upload file cho lesson (pdf, slide, video)
export async function uploadLessonFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await axios.post(API_ENDPOINTS.upload.lessonFile, formData);
  return res.data.url;
}
