import sequelize from '../../config/sequelize.js';
import { DataTypes } from 'sequelize';

import defineEnrollment from './enrollment.js';
import defineProgress from './progress.js';
import defineAssignment from './assignment.js';
import defineSubmission from './submission.js';
import defineSchedule from './schedule.js';
import defineUser from './user.js';
import defineInstructor from './instructor.js';
import defineCourse from './course.js';
import defineModule from './module.js';
import defineLesson from './lesson.js';
import defineLessonContent from './lessonContent.js';
import defineReview from './review.js';
import defineFaq from './faq.js';
import defineCoursePackage from './coursePackage.js';
import defineNews from './news.js';

const db = {};

db.User = defineUser(sequelize, DataTypes);
db.Instructor = defineInstructor(sequelize, DataTypes);
db.Course = defineCourse(sequelize, DataTypes);
db.Module = defineModule(sequelize, DataTypes);
db.Lesson = defineLesson(sequelize, DataTypes);
db.LessonContent = defineLessonContent(sequelize, DataTypes);
db.Review = defineReview(sequelize, DataTypes);
db.Faq = defineFaq(sequelize, DataTypes);
db.CoursePackage = defineCoursePackage(sequelize, DataTypes);
db.News = defineNews(sequelize, DataTypes);

// Associations
db.Course.hasMany(db.Module, { foreignKey: 'course_id', as: 'modules' });
db.Module.belongsTo(db.Course, { foreignKey: 'course_id', as: 'course' });

db.Module.hasMany(db.Lesson, { foreignKey: 'module_id', as: 'lessons' });
db.Lesson.belongsTo(db.Module, { foreignKey: 'module_id', as: 'module' });

db.Lesson.hasOne(db.LessonContent, { foreignKey: 'lesson_id', as: 'content' });
db.LessonContent.belongsTo(db.Lesson, { foreignKey: 'lesson_id', as: 'lesson' });

db.Course.hasMany(db.Review, { foreignKey: 'course_id', as: 'reviews' });
db.Review.belongsTo(db.Course, { foreignKey: 'course_id', as: 'course' });

db.Course.hasMany(db.Faq, { foreignKey: 'course_id', as: 'faqs' });
db.Faq.belongsTo(db.Course, { foreignKey: 'course_id', as: 'course' });
db.Course.belongsTo(db.Instructor, { foreignKey: 'instructorId', as: 'instructor' });
db.Instructor.hasMany(db.Course, { foreignKey: 'instructorId', as: 'courses' });

db.CoursePackage.belongsToMany(db.Course, { through: 'CoursePackageCourses', foreignKey: 'packageId', otherKey: 'courseId', as: 'courses' });
db.Enrollment = defineEnrollment(sequelize, DataTypes);
db.Progress = defineProgress(sequelize, DataTypes);
db.Assignment = defineAssignment(sequelize, DataTypes);
db.Submission = defineSubmission(sequelize, DataTypes);
db.Schedule = defineSchedule(sequelize, DataTypes);
export const Enrollment = db.Enrollment;
export const Progress = db.Progress;
export const Assignment = db.Assignment;
export const Submission = db.Submission;
export const Schedule = db.Schedule;
export const CoursePackage = db.CoursePackage;

export const User = db.User;
export const Instructor = db.Instructor;
export const Course = db.Course;
export const Module = db.Module;
export const Lesson = db.Lesson;
export const LessonContent = db.LessonContent;
export const Review = db.Review;
export const Faq = db.Faq;

export const News = db.News;


export default db;
