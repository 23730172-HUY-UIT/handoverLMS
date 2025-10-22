const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    // User: Người dùng hệ thống (học viên, giảng viên, quản trị)
    // Quan hệ: Enrollment (nhiều-nhiều với Course), CourseInstructor (nhiều-nhiều với Course), AssignmentUser (nhiều-nhiều với Assignment), Submission, Progress, Review
    const User = sequelize.define('User', {
        user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }, // PK
        username: { type: DataTypes.STRING, allowNull: false, unique: true },
        password: { type: DataTypes.STRING, allowNull: false },
        role: { type: DataTypes.STRING, allowNull: false, defaultValue: 'user' }, // user/admin/instructor
        name: { type: DataTypes.STRING },
        email: { type: DataTypes.STRING },
        level: { type: DataTypes.STRING, defaultValue: 'staff' },
        title: { type: DataTypes.STRING, defaultValue: 'staff' },
        position: { type: DataTypes.STRING, defaultValue: 'staff' },
        start_date: { type: DataTypes.DATE },
        department: { type: DataTypes.STRING },
        promotion: { type: DataTypes.BOOLEAN, defaultValue: false },
    });

    // Course: Khóa học
    // Quan hệ: Enrollment (nhiều-nhiều với User), CourseInstructor (nhiều-nhiều với User), Lesson (1-nhiều), AssignmentCourse (nhiều-nhiều với Assignment), Progress, Review, Tag
    const Course = sequelize.define('Course', {
        course_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }, // PK
        title: { type: DataTypes.STRING },
        subtitle: { type: DataTypes.STRING },
        description: { type: DataTypes.TEXT },
        image: { type: DataTypes.STRING },
        level: { type: DataTypes.STRING },
        schedule: { type: DataTypes.STRING },
        duration: { type: DataTypes.INTEGER },
        effort: { type: DataTypes.STRING },
        language: { type: DataTypes.STRING },
        certificate: { type: DataTypes.BOOLEAN },
        rating: { type: DataTypes.FLOAT },
        rating_count: { type: DataTypes.INTEGER },
        tags: { type: DataTypes.ARRAY(DataTypes.STRING) },
        skills: { type: DataTypes.ARRAY(DataTypes.STRING) },
        outcomes: { type: DataTypes.ARRAY(DataTypes.STRING) },
        instructorId: { type: DataTypes.INTEGER, field: 'instructor_id' },
    });

    // Lesson: Bài học thuộc Module và Course
    // Quan hệ: Course (nhiều-1), Progress, Assignment
    const Lesson = sequelize.define('Lesson', {
        lesson_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }, // PK
        module_id: { type: DataTypes.INTEGER }, // FK -> Module
        title: { type: DataTypes.STRING },
        duration: { type: DataTypes.INTEGER },
        content: { type: DataTypes.TEXT },
    });

    // Enrollment: Bảng trung gian User-Course (nhiều-nhiều)
    // Quan hệ: User, Course
    const Enrollment = sequelize.define('Enrollment', {
        enrollment_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'enrollment_id' },
        user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' }, // FK
        course_id: { type: DataTypes.INTEGER, allowNull: false, field: 'course_id' }, // FK
        enrollment_date: { type: DataTypes.DATE },
        status: { type: DataTypes.STRING },
    });

    // Assignment: Bài tập thuộc Lesson
    // Quan hệ: Lesson (nhiều-1), AssignmentCourse (nhiều-nhiều với Course), AssignmentUser (nhiều-nhiều với User), Submission, Progress
    const Assignment = sequelize.define('Assignment', {
        assignment_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'assignment_id' },
        lesson_id: { type: DataTypes.INTEGER, allowNull: false, field: 'lesson_id' }, // FK
        title: { type: DataTypes.STRING },
        description: { type: DataTypes.TEXT },
        due_date: { type: DataTypes.DATE },
        max_score: { type: DataTypes.INTEGER },
    });

    // Submission: Bài nộp của User cho Assignment
    // Quan hệ: Assignment (nhiều-1), User (nhiều-1)
    const Submission = sequelize.define('Submission', {
        submission_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'submission_id' },
        assignment_id: { type: DataTypes.INTEGER, allowNull: false, field: 'assignment_id' }, // FK
        user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' }, // FK
        submitted_at: { type: DataTypes.DATE },
        score: { type: DataTypes.INTEGER },
        feedback: { type: DataTypes.TEXT },
    });

    // Progress: Tiến độ học tập của User cho Lesson/Assignment/Course
    // Quan hệ: User (nhiều-1), Lesson (nhiều-1), Assignment (nhiều-1), Course (nhiều-1)
    const Progress = sequelize.define('Progress', {
        progress_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'progress_id' },
        user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' }, // FK
        lesson_id: { type: DataTypes.INTEGER, allowNull: false, field: 'lesson_id' }, // FK
        completed: { type: DataTypes.BOOLEAN },
        timestamp: { type: DataTypes.DATE },
    });

    // Review: Đánh giá khóa học của User
    // Quan hệ: Course (nhiều-1), User (nhiều-1)
    const Review = sequelize.define('Review', {
        review_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'review_id' },
        course_id: { type: DataTypes.INTEGER, field: 'course_id' }, // FK
        user_name: { type: DataTypes.STRING },
        rating: { type: DataTypes.FLOAT },
        comment: { type: DataTypes.TEXT },
    });

    // Tag: Nhãn cho Course
    // Quan hệ: Course (nhiều-nhiều)
    const Tag = sequelize.define('Tag', {
        tag_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'tag_id' },
        tag_name: { type: DataTypes.STRING },
    });

    // CourseInstructor: Bảng trung gian Course-User (nhiều-nhiều, giảng viên)
    const CourseInstructor = sequelize.define('CourseInstructor', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        course_id: { type: DataTypes.INTEGER }, // FK
        user_id: { type: DataTypes.INTEGER }, // FK
    });

    // AssignmentCourse: Bảng trung gian Assignment-Course (nhiều-nhiều)
    const AssignmentCourse = sequelize.define('AssignmentCourse', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        assignment_id: { type: DataTypes.INTEGER }, // FK
        course_id: { type: DataTypes.INTEGER }, // FK
    });

    // AssignmentUser: Bảng trung gian Assignment-User (nhiều-nhiều)
    const AssignmentUser = sequelize.define('AssignmentUser', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        assignment_id: { type: DataTypes.INTEGER }, // FK
        user_id: { type: DataTypes.INTEGER }, // FK
    });

    // Thiết lập mối quan hệ
    User.belongsToMany(Course, { through: Enrollment, onDelete: 'CASCADE' });
    Course.belongsToMany(User, { through: Enrollment, onDelete: 'CASCADE' });

    Course.hasMany(Lesson, { onDelete: 'CASCADE' });
    Lesson.belongsTo(Course);

    Course.belongsToMany(User, { through: CourseInstructor, as: 'Instructors', onDelete: 'CASCADE' });
    User.belongsToMany(Course, { through: CourseInstructor, as: 'TeachingCourses', onDelete: 'CASCADE' });

    Assignment.belongsToMany(Course, { through: AssignmentCourse, onDelete: 'CASCADE' });
    Course.belongsToMany(Assignment, { through: AssignmentCourse, onDelete: 'CASCADE' });

    Assignment.belongsToMany(User, { through: AssignmentUser, onDelete: 'CASCADE' });
    User.belongsToMany(Assignment, { through: AssignmentUser, onDelete: 'CASCADE' });

    Assignment.hasMany(Submission, { onDelete: 'CASCADE' });
    Submission.belongsTo(Assignment);
    User.hasMany(Submission, { onDelete: 'CASCADE' });
    Submission.belongsTo(User);

    Assignment.hasMany(Progress, { onDelete: 'CASCADE' });
    Progress.belongsTo(Assignment);
    User.hasMany(Progress, { onDelete: 'CASCADE' });
    Progress.belongsTo(User);
    Course.hasMany(Progress, { onDelete: 'CASCADE' });
    Progress.belongsTo(Course);

    Course.hasMany(Review, { onDelete: 'CASCADE' });
    Review.belongsTo(Course);
    User.hasMany(Review, { onDelete: 'CASCADE' });
    Review.belongsTo(User);

    Course.belongsToMany(Tag, { through: 'CourseTag', onDelete: 'CASCADE' });
    Tag.belongsToMany(Course, { through: 'CourseTag', onDelete: 'CASCADE' });

    return {
        User,
        Course,
        Lesson,
        Enrollment,
        Assignment,
        Submission,
        Progress,
        Review,
        Tag,
        CourseInstructor,
        AssignmentCourse,
        AssignmentUser,
    };
};
