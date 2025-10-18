import express from 'express';
import * as courseService from '../src/services/courseService.js';

const router = express.Router();

// Test API: Get all courses
router.get('/test-courses', async (req, res) => {
  try {
    const courses = await courseService.getAllCourses({ sort: req.query.sort });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
// Test API: Get course by id
router.get('/test-courses/:id', async (req, res) => {
  try {
    const courseId = parseInt(req.params.id, 10);
    if (isNaN(courseId)) return res.status(400).json({ error: 'Invalid course id' });
    const course = await courseService.getCourseById(courseId);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
