import express from 'express';
import { getCourseDetail, updateCourse, createCourse, deleteCourse, getAllCourses } from '../controllers/courseController.js';
import { authenticateJWT } from '../middleware/auth.js';


const router = express.Router();
// Lấy full khóa học
router.get('/', getAllCourses);

// Tạo mới khóa học
router.post('/', authenticateJWT, createCourse);

// Lấy khóa học theo :id
router.get('/:id', getCourseDetail);

// Cập nhật mới khóa học
router.put('/:id', authenticateJWT, updateCourse);

// Xóa khóa học
router.delete('/:id', authenticateJWT, deleteCourse);

export default router;
