/**
 * Database table descriptions (reference)
 *
 * courses
 * - id: integer PK
 * - title: text
 * - subtitle: text
 * - description: text
 * - image: text (url)
 * - level: text
 * - schedule: text
 * - duration: integer
 * - effort: text
 * - language: text
 * - certificate: boolean
 * - rating: numeric
 * - rating_count: integer
 * - tags: text[]
 * - skills: text[]
 * - outcomes: text[]
 * - instructor_id: integer FK -> instructors.id
 *
 * modules
 * - id: integer PK
 * - course_id: integer FK -> courses.id
 * - title: text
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
 *
 * reviews
 * - id, course_id, user_name, rating, comment
 *
 * faqs
 * - id, course_id, question, answer
 */

import * as courseService from '../services/courseService.js';

export const deleteCourseById = courseService.deleteCourseById;
export const getCourseById = courseService.getCourseById;
export const updateCourseById = courseService.updateCourseById;
export const createCourse = courseService.createCourse;
