import db from '../models/sequelize/index.js';
import { checkIdExists } from '../utils/checkId.js';


// Lấy danh sách khoá học cho CoursesLibraryPage
export async function getAllCourses({ sort } = {}) {
  const order = sort === 'rating' ? [['rating', 'DESC']] : [['course_id', 'DESC']];
  const courses = await db.Course.findAll({
    attributes: ['course_id', 'title', 'image', 'description', 'rating', 'tags', 'skills', 'level', 'schedule', 'certificate'],
    order
  });
  // Map sang interface Course của frontend
  return courses;
}


export async function deleteCourseById(courseId) {
  // Use Sequelize ORM for cascading deletes
  const modules = await db.Module.findAll({ where: { course_id: courseId }, attributes: ['module_id'] });
  const moduleIds = modules.map(m => m.module_id);
  if (moduleIds.length > 0) {
    await db.Lesson.destroy({ where: { module_id: moduleIds } });
  }
  await db.Module.destroy({ where: { course_id: courseId } });
  await db.Review.destroy({ where: { course_id: courseId } });
  await db.Faq.destroy({ where: { course_id: courseId } });
  await db.Course.destroy({ where: { course_id: courseId } });
}

export async function getCourseById(courseId) {
  // Use Sequelize models to eager-load associations and preserve the original return shape
  const course = await db.Course.findOne({
    where: { course_id: courseId },
    include: [
      { model: db.Instructor, as: 'instructor', attributes: ['name', 'title', 'avatar', 'bio'] },
      { model: db.Module, as: 'modules', attributes: ['module_id', 'title'], include: [
        { model: db.Lesson, as: 'lessons', attributes: ['lesson_id', 'title', 'duration'],
            include: [
          { model: db.LessonContent, as: 'content', attributes: ['video_url', 'slide_url', 'pdf_url', 'content'] }
        ]
        }
      ] },
  { model: db.Review, as: 'reviews', attributes: [['user_name', 'user'], 'rating', 'comment', 'review_id'], separate: true, order: [['review_id', 'DESC']] },
  { model: db.Faq, as: 'faqs', attributes: [['question', 'q'], ['answer', 'a'], 'faq_id'], separate: true, order: [['faq_id', 'ASC']] }
    ]
  });

  if (!course) return null;

  // Map Sequelize instance to the exact shape previously returned
  const result = {
    course_id: course.course_id,
    title: course.title,
    subtitle: course.subtitle,
    description: course.description,
    image: course.image,
    level: course.level,
    schedule: course.schedule,
    duration: course.duration,
    effort: course.effort,
    language: course.language,
    certificate: course.certificate,
    rating: course.rating,
    ratingCount: course.rating_count,
    tags: course.tags,
    skills: course.skills,
    outcomes: course.outcomes,
    instructor: course.instructor ? {
      name: course.instructor.name,
      title: course.instructor.title,
      avatar: course.instructor.avatar,
      bio: course.instructor.bio,
    } : null,
    modules: (course.modules || []).map(m => ({
      id: m.module_id,
      title: m.title,
      lessons: (m.lessons || []).map(l => ({ id: l.lesson_id, title: l.title, duration: l.duration }))
    })),
  reviews: (course.reviews || []).map(r => ({ id: r.review_id, user: r.user, rating: r.rating, comment: r.comment })),
  faqs: (course.faqs || []).map(f => ({ id: f.faq_id, q: f.q, a: f.a }))
  };

  return result;
}

export async function updateCourseById(courseId, data) {
  // Transactional update using Sequelize models
  const t = await db.Course.sequelize.transaction();
  try {
    // Update course fields
    const fields = ['title', 'subtitle', 'description', 'image', 'level', 'schedule', 'duration', 'effort', 'language', 'certificate', 'tags', 'skills', 'outcomes'];
    const updateData = {};
    for (const field of fields) {
      if (data[field] !== undefined) updateData[field] = data[field];
    }
  await db.Course.update(updateData, { where: { course_id: courseId }, transaction: t });

  // Fetch existing modules/lessons
  const dbModules = await db.Module.findAll({ where: { course_id: courseId }, transaction: t });
  const dbModuleIds = dbModules.map(m => m.module_id);
  const dbLessons = await db.Lesson.findAll({ where: { module_id: dbModuleIds }, transaction: t });
  const dbLessonIds = dbLessons.map(l => l.lesson_id);

    // Upsert modules
    const newModuleIds = [];
    for (const mod of data.modules || []) {
      if (mod.id && dbModuleIds.includes(mod.id)) {
        await db.Module.update({ title: mod.title }, { where: { module_id: mod.id }, transaction: t });
        newModuleIds.push(mod.id);
      } else {
        // Luôn để DB tự động tăng id
        const newMod = await db.Module.create({ course_id: courseId, title: mod.title }, { transaction: t });
        mod.id = newMod.module_id;
        newModuleIds.push(mod.id);
      }
    }

    // Delete removed modules/lessons
    const toDeleteModuleIds = dbModuleIds.filter(id => !newModuleIds.includes(id));
    if (toDeleteModuleIds.length > 0) {
      await db.Lesson.destroy({ where: { module_id: toDeleteModuleIds }, transaction: t });
      await db.Module.destroy({ where: { module_id: toDeleteModuleIds }, transaction: t });
    }

    // Upsert lessons
    const newLessonIds = [];
    for (const mod of data.modules || []) {
      for (const lesson of mod.lessons || []) {
        if (lesson.id && dbLessonIds.includes(lesson.id)) {
          await db.Lesson.update({ title: lesson.title, duration: lesson.duration || null, module_id: mod.id }, { where: { lesson_id: lesson.id }, transaction: t });
          newLessonIds.push(lesson.id);
        } else {
          // Luôn để DB tự động tăng id
          const newLesson = await db.Lesson.create({ module_id: mod.id, title: lesson.title, duration: lesson.duration || null }, { transaction: t });
          lesson.id = newLesson.lesson_id;
          newLessonIds.push(lesson.id);
        }
      }
    }

    // Delete removed lessons
    const toDeleteLessonIds = dbLessonIds.filter(id => !newLessonIds.includes(id));
    if (toDeleteLessonIds.length > 0) {
      await db.Lesson.destroy({ where: { lesson_id: toDeleteLessonIds }, transaction: t });
    }

    // Upsert lesson content
    const dbLessonContents = await db.LessonContent.findAll({ where: { lesson_id: newLessonIds }, transaction: t });
    const dbLessonContentIds = dbLessonContents.map(r => r.lesson_id);
    for (const mod of data.modules || []) {
      for (const lesson of mod.lessons || []) {
        if (!lesson.content) continue;
        const { video_url, slide_url, pdf_url, content } = lesson.content;
        if (lesson.id && dbLessonContentIds.includes(lesson.id)) {
          await db.LessonContent.update({ video_url: video_url || null, slide_url: slide_url || null, pdf_url: pdf_url || null, content: content ?? '' }, { where: { lesson_id: lesson.id }, transaction: t });
        } else {
          await db.LessonContent.create({ lesson_id: lesson.id, video_url: video_url || null, slide_url: slide_url || null, pdf_url: pdf_url || null, content: content ?? '' }, { transaction: t });
        }
      }
    }

    await t.commit();
    return getCourseById(courseId);
  } catch (err) {
    await t.rollback();
    throw err;
  }
}
export async function createCourse(data) {
  // Transactional creation using Sequelize ORM
  const transaction = await db.Course.sequelize.transaction();
  try {
    const fields = ['title', 'subtitle', 'description', 'image', 'level', 'schedule', 'duration', 'effort', 'language', 'certificate', 'tags', 'skills', 'outcomes'];
    const courseData = {};
    for (const field of fields) {
      if (data[field] !== undefined) courseData[field] = data[field];
    }
    const course = await db.Course.create(courseData, { transaction });
    if (Array.isArray(data.modules)) {
      for (const mod of data.modules) {
        const module = await db.Module.create({ course_id: course.course_id, title: mod.title }, { transaction });
        if (Array.isArray(mod.lessons)) {
          for (const lesson of mod.lessons) {
            const lessonObj = await db.Lesson.create({ module_id: module.module_id, title: lesson.title, duration: lesson.duration || null }, { transaction });
            if (lesson.content) {
              const { video_url, slide_url, pdf_url, content } = lesson.content;
              await db.LessonContent.create({ lesson_id: lessonObj.lesson_id, video_url: video_url || null, slide_url: slide_url || null, pdf_url: pdf_url || null, content: content ?? '' }, { transaction });
            }
          }
        }
      }
    }
    await transaction.commit();
    return getCourseById(course.course_id);
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
}


