import db from '../src/models/sequelize/index.js';
import { updateCourseById, getCourseById } from '../src/services/courseService.js';

async function test() {
  try {
    // Test updateCourseById with sample data (adjust courseId and data as needed)
    const courseId = 1;
    const updateData = {
      title: 'Updated Title',
      subtitle: 'Updated Subtitle',
      description: 'Updated Description',
      modules: [
        { title: 'Module 1', lessons: [ { title: 'Lesson 1', duration: 30 } ] },
        { title: 'Module 2', lessons: [ { title: 'Lesson 2', duration: 45 } ] }
      ]
    };
    const updated = await updateCourseById(courseId, updateData);
    console.log('Updated course:', JSON.stringify(updated, null, 2));

    // Test getCourseById
    const course = await getCourseById(courseId);
    console.log('Fetched course:', JSON.stringify(course, null, 2));
  } catch (err) {
    console.error('Test error:', err);
  } finally {
    await db.Course.sequelize.close();
  }
}

test();
