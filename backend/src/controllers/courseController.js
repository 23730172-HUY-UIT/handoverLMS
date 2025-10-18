// GET /api/courses
import { courseService } from '../services/index.js';



export async function createCourse(req, res) {
  try {
    const data = req.body;
    const created = await courseService.createCourse(data);
    res.json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


export async function getAllCourses(req, res) {
  try {
    const { sort } = req.query;
    const rows = await courseService.getAllCourses(sort);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


export async function getCourseDetail(req, res) {
  try {
    const courseId = req.params.id;
    const course = await courseService.getCourseById(courseId);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateCourse(req, res) {
  try {
    const courseId = req.params.id;
    const data = req.body;
    const updated = await courseService.updateCourseById(courseId, data);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
}


export async function deleteCourse(req, res) {
  try {
    const courseId = req.params.id;
    await courseService.deleteCourseById(courseId);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}