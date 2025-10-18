import { LessonContent } from '../models/sequelize/index.js';

export async function getLessonContentByLessonId(lessonId) {
  const content = await LessonContent.findOne({ where: { lessonId } });
  return content ? content.get({ plain: true }) : null;
}
