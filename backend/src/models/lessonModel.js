/**
 * Database table descriptions (reference)
 *
 * lessons
 * - id: integer PK
 * - module_id: integer FK -> modules.id
 * - title: text
 * - duration: integer (minutes)
 *
 * lesson_content
 * - lesson_id: integer PK FK -> lessons.id
 * - video_url: text
 * - slide_url: text
 * - pdf_url: text
 * - content: text
 */

import * as lessonService from '../services/lessonService.js';

export const getLessonContentByLessonId = lessonService.getLessonContentByLessonId;
