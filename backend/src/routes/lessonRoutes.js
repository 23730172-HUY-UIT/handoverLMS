import express from 'express';
import { getLessonContent } from '../controllers/lessonController.js';

const router = express.Router();

// GET /api/lessons/:id/content
router.get('/:id/content', getLessonContent);

export default router;
