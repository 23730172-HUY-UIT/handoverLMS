import { getLessonContentByLessonId } from '../services/lessonService.js';

export async function getLessonContent(req, res) {
  try {
    const lessonId = req.params.id;
    const content = await getLessonContentByLessonId(lessonId);
    if (!content) return res.status(404).json({ error: 'Lesson content not found' });
    res.json(content);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
