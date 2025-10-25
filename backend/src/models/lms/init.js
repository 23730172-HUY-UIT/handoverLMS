// const {DataTypes} = require('sequelize');
import { DataTypes } from 'sequelize';
import sequelize from '../../config/sequelize.js';

export default function db (sequelize) {
    // User: Người dùng hệ thống (học viên, giảng viên, quản trị)
    // Quan hệ: Enrollment (nhiều-nhiều với Course), CourseInstructor (nhiều-nhiều với Course), AssignmentUser (nhiều-nhiều với Assignment), Submission, Progress, Review
    const User = sequelize.define('User', {
        user_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true}, // PK
        username: {type: DataTypes.STRING, allowNull: false, unique: true},
        password: {type: DataTypes.STRING, allowNull: false},
        role: {type: DataTypes.STRING, allowNull: false, defaultValue: 'user'}, // user/admin/instructor
        name: {type: DataTypes.STRING},
        email: {type: DataTypes.STRING},
        level: {type: DataTypes.STRING, defaultValue: 'staff'},
        title: {type: DataTypes.STRING, defaultValue: 'staff'},
        position: {type: DataTypes.STRING, defaultValue: 'staff'},
        start_date: {type: DataTypes.DATE},
        department: {type: DataTypes.STRING},
        promotion: {type: DataTypes.BOOLEAN, defaultValue: false},
    });

    // Course: Khóa học
    // Quan hệ: Enrollment (nhiều-nhiều với User), CourseInstructor (nhiều-nhiều với User), Lesson (1-nhiều), AssignmentCourse (nhiều-nhiều với Assignment), Progress, Review, Tag
    const Course = sequelize.define('Course', {
        course_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true}, // PK
        title: {type: DataTypes.STRING},
        subtitle: {type: DataTypes.STRING},
        description: {type: DataTypes.TEXT},
        image: {type: DataTypes.STRING},
        level: {type: DataTypes.STRING},
        schedule: {type: DataTypes.STRING},
        duration: {type: DataTypes.INTEGER},
        effort: {type: DataTypes.STRING},
        language: {type: DataTypes.STRING},
        certificate: {type: DataTypes.BOOLEAN},
        rating: {type: DataTypes.FLOAT},
        rating_count: {type: DataTypes.INTEGER},
        tags: {type: DataTypes.ARRAY(DataTypes.STRING)},
        skills: {type: DataTypes.ARRAY(DataTypes.STRING)},
        outcomes: {type: DataTypes.ARRAY(DataTypes.STRING)},
        instructorId: {type: DataTypes.INTEGER, field: 'instructor_id'},
    });

    // Lesson: Bài học thuộc Module và Course
    // Quan hệ: Course (nhiều-1), Progress, Assignment
    const Lesson = sequelize.define('Lesson', {
        lesson_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true}, // PK
        module_id: {type: DataTypes.INTEGER, allowNull: false, field: 'module_id'}, // FK -> Module
        title: {type: DataTypes.STRING},
        duration: {type: DataTypes.INTEGER},
        content: {type: DataTypes.TEXT},
    });

    // Module: Module/Chương của khóa học
    // Quan hệ: Course (nhiều-1), Lesson (1-nhiều)
    const Module = sequelize.define('Module', {
        module_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true}, // PK
        course_id: {type: DataTypes.INTEGER, allowNull: false, field: 'course_id'}, // FK -> Course
        title: {type: DataTypes.STRING},
        order: {type: DataTypes.INTEGER}, // Thứ tự của module trong khóa học
    });

    // Enrollment: Bảng trung gian User-Course (nhiều-nhiều)
    // Quan hệ: User, Course
    const Enrollment = sequelize.define('Enrollment', {
        enrollment_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'enrollment_id'},
        user_id: {type: DataTypes.INTEGER, allowNull: false, field: 'user_id'}, // FK
        course_id: {type: DataTypes.INTEGER, allowNull: false, field: 'course_id'}, // FK
        enrollment_date: {type: DataTypes.DATE},
        status: {type: DataTypes.STRING},
    });

    // Assignment: Bài tập thuộc Lesson
    // Quan hệ: Lesson (nhiều-1), AssignmentCourse (nhiều-nhiều với Course), AssignmentUser (nhiều-nhiều với User), Submission, Progress
    const Assignment = sequelize.define('Assignment', {
        assignment_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'assignment_id'},
        lesson_id: {type: DataTypes.INTEGER, allowNull: false, field: 'lesson_id'}, // FK
        title: {type: DataTypes.STRING},
        description: {type: DataTypes.TEXT},
        due_date: {type: DataTypes.DATE},
        max_score: {type: DataTypes.INTEGER},
    });

    // Submission: Bài nộp của User cho Assignment
    // Quan hệ: Assignment (nhiều-1), User (nhiều-1)
    const Submission = sequelize.define('Submission', {
        submission_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'submission_id'},
        assignment_id: {type: DataTypes.INTEGER, allowNull: false, field: 'assignment_id'}, // FK
        user_id: {type: DataTypes.INTEGER, allowNull: false, field: 'user_id'}, // FK
        submitted_at: {type: DataTypes.DATE},
        score: {type: DataTypes.INTEGER},
        feedback: {type: DataTypes.TEXT},
    });

    // Progress: Tiến độ học tập của User cho Lesson/Assignment/Course
    // Quan hệ: User (nhiều-1), Lesson (nhiều-1), Assignment (nhiều-1), Course (nhiều-1)
    const Progress = sequelize.define('Progress', {
        progress_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'progress_id'},
        user_id: {type: DataTypes.INTEGER, allowNull: false, field: 'user_id'}, // FK
        lesson_id: {type: DataTypes.INTEGER, allowNull: false, field: 'lesson_id'}, // FK
        completed: {type: DataTypes.BOOLEAN},
        timestamp: {type: DataTypes.DATE},
    });


    const LessonContent = sequelize.define('LessonContent', {
        lesson_contentId: { type: DataTypes.INTEGER, field: 'lesson_id', primaryKey: true },
        video_url: { type: DataTypes.STRING },
        slide_url: { type: DataTypes.STRING },
        pdf_url: { type: DataTypes.STRING },
        content: { type: DataTypes.TEXT }
    }, {
        tableName: 'lesson_content',
        timestamps: false,
    });

    // Review: Đánh giá khóa học của User
    // Quan hệ: Course (nhiều-1), User (nhiều-1)
    const Review = sequelize.define('Review', {
        review_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'review_id'},
        course_id: {type: DataTypes.INTEGER, field: 'course_id'}, // FK
        user_name: {type: DataTypes.STRING},
        rating: {type: DataTypes.FLOAT},
        comment: {type: DataTypes.TEXT},
    });

    // Tag: Nhãn cho Course
    // Quan hệ: Course (nhiều-nhiều)
    const Tag = sequelize.define('Tag', {
        tag_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'tag_id'},
        tag_name: {type: DataTypes.STRING},
    });

    // Instructor: Hồ sơ giảng viên (có thể liên kết tới User account qua user_id)
    // Chúng ta chuẩn hoá: instructor là thực thể riêng nhưng có thể liên kết tới user (nếu cần)
    const Instructor = sequelize.define('Instructor', {
        instructor_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'instructor_id'},
        user_id: {type: DataTypes.INTEGER, allowNull: true, field: 'user_id'}, // optional link to User
        name: {type: DataTypes.STRING},
        title: {type: DataTypes.STRING},
        avatar: {type: DataTypes.STRING},
        bio: {type: DataTypes.TEXT},
    });

    // CoursePackage: Gói khóa học (career path) - chứa nhiều khóa học
    // Lưu ý: chúng ta hỗ trợ cả mảng course_ids như cache/shortcut và quan hệ chuẩn many-to-many thông qua PackageCourseItem
    const CoursePackage = sequelize.define('CoursePackage', {
        course_package_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'course_package_id'},
        title: {type: DataTypes.STRING},
        description: {type: DataTypes.TEXT},
        course_ids: {type: DataTypes.ARRAY(DataTypes.INTEGER)}, // optional denormalized list for quick reads
        instructor_id: {type: DataTypes.INTEGER}, // owner/instructor (FK -> Instructor)
        image: {type: DataTypes.STRING},
        price: {type: DataTypes.FLOAT, defaultValue: 0},
        level: {type: DataTypes.STRING},
        featured: {type: DataTypes.BOOLEAN, defaultValue: false},
    });

    // PackageCourseItem: bảng trung gian CoursePackage <-> Course (cho phép sắp xếp thứ tự khóa học trong gói)
    const PackageCourseItem = sequelize.define('PackageCourseItem', {
        id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
        course_package_id: {type: DataTypes.INTEGER}, // FK
        course_id: {type: DataTypes.INTEGER}, // FK
        order: {type: DataTypes.INTEGER, defaultValue: 0}, // thứ tự khóa học trong gói
    });

    // CourseInstructor: Bảng trung gian Course-User (nhiều-nhiều, giảng viên)
    const CourseInstructor = sequelize.define('CourseInstructor', {
        id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
        course_id: {type: DataTypes.INTEGER}, // FK
        user_id: {type: DataTypes.INTEGER}, // FK
    });

    // AssignmentCourse: Bảng trung gian Assignment-Course (nhiều-nhiều)
    const AssignmentCourse = sequelize.define('AssignmentCourse', {
        id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
        assignment_id: {type: DataTypes.INTEGER}, // FK
        course_id: {type: DataTypes.INTEGER}, // FK
    });

    // AssignmentUser: Bảng trung gian Assignment-User (nhiều-nhiều)
    const AssignmentUser = sequelize.define('AssignmentUser', {
        id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
        assignment_id: {type: DataTypes.INTEGER}, // FK
        user_id: {type: DataTypes.INTEGER}, // FK
    });

    // Thiết lập mối quan hệ giữa các bảng
    // User <-> Course: Học viên đăng ký khóa học (nhiều-nhiều)
    User.belongsToMany(Course, {through: Enrollment, onDelete: 'CASCADE'});
    Course.belongsToMany(User, {through: Enrollment, onDelete: 'CASCADE'});

    // Course -> Module: Một khóa học có nhiều module
    Course.hasMany(Module, {onDelete: 'CASCADE'});
    Module.belongsTo(Course);
    // Module -> Lesson: Một module có nhiều bài học
    Module.hasMany(Lesson, {onDelete: 'CASCADE'});
    Lesson.belongsTo(Module);

    // Course <-> User: Giảng viên dạy nhiều khóa học (nhiều-nhiều, thông qua CourseInstructor)
    Course.belongsToMany(User, {through: CourseInstructor, as: 'Instructors', onDelete: 'CASCADE'});
    User.belongsToMany(Course, {through: CourseInstructor, as: 'TeachingCourses', onDelete: 'CASCADE'});

    // Assignment <-> Course: Bài tập liên kết với nhiều khóa học (nhiều-nhiều)
    Assignment.belongsToMany(Course, {through: AssignmentCourse, onDelete: 'CASCADE'});
    Course.belongsToMany(Assignment, {through: AssignmentCourse, onDelete: 'CASCADE'});

    // Lesson -> Assignment: Một bài học có nhiều bài tập
    Lesson.hasMany(Assignment, {onDelete: 'CASCADE'});
    Assignment.belongsTo(Lesson);

    // --- Mối quan hệ cho CoursePackage ---
    // CoursePackage <-> Course: nhiều-nhiều thông qua PackageCourseItem (cho phép order)
    CoursePackage.belongsToMany(Course, {through: PackageCourseItem, onDelete: 'CASCADE'});
    Course.belongsToMany(CoursePackage, {through: PackageCourseItem, onDelete: 'CASCADE'});
    // expose items trực tiếp để truy vấn thứ tự và metadata
    CoursePackage.hasMany(PackageCourseItem, {foreignKey: 'course_package_id', onDelete: 'CASCADE'});
    PackageCourseItem.belongsTo(CoursePackage, {foreignKey: 'course_package_id'});
    Course.hasMany(PackageCourseItem, {foreignKey: 'course_id', onDelete: 'CASCADE'});
    PackageCourseItem.belongsTo(Course, {foreignKey: 'course_id'});

    // Course <-> Instructor: Một khóa học có một Instructor (profile), Instructor có nhiều Course
    Course.belongsTo(Instructor, {foreignKey: 'instructor_id', as: 'Instructor'});
    Instructor.hasMany(Course, {foreignKey: 'instructor_id', as: 'Courses'});

    // CoursePackage -> Instructor (owner)
    CoursePackage.belongsTo(Instructor, {as: 'Instructor', foreignKey: 'instructor_id'});
    Instructor.hasMany(CoursePackage, {as: 'Packages', foreignKey: 'instructor_id'});

    // Instructor -> User (tuỳ chọn link user account)
    Instructor.belongsTo(User, {foreignKey: 'user_id', as: 'UserAccount'});
    User.hasOne(Instructor, {foreignKey: 'user_id', as: 'InstructorProfile'});

    // Assignment <-> User: Bài tập được giao cho nhiều học viên (nhiều-nhiều)
    Assignment.belongsToMany(User, {through: AssignmentUser, onDelete: 'CASCADE'});
    User.belongsToMany(Assignment, {through: AssignmentUser, onDelete: 'CASCADE'});

    // Assignment -> Submission: Một bài tập có nhiều bài nộp
    Assignment.hasMany(Submission, {onDelete: 'CASCADE'});
    Submission.belongsTo(Assignment);
    // User -> Submission: Một học viên có nhiều bài nộp
    User.hasMany(Submission, {onDelete: 'CASCADE'});
    Submission.belongsTo(User);

    // Progress: Tiến độ học tập của học viên
    // User -> Progress: Một học viên có nhiều tiến độ
    User.hasMany(Progress, {onDelete: 'CASCADE'});
    Progress.belongsTo(User);
    // Course -> Progress: Một khóa học có nhiều tiến độ
    Course.hasMany(Progress, {onDelete: 'CASCADE'});
    Progress.belongsTo(Course);
    // Lesson -> Progress: Một bài học có nhiều tiến độ
    Lesson.hasMany(Progress, {onDelete: 'CASCADE'});
    Progress.belongsTo(Lesson);
    // Assignment -> Progress: Một bài tập có nhiều tiến độ
    Assignment.hasMany(Progress, {onDelete: 'CASCADE'});
    Progress.belongsTo(Assignment);

    // Course -> Review: Một khóa học có nhiều đánh giá
    Course.hasMany(Review, {onDelete: 'CASCADE'});
    Review.belongsTo(Course);
    // User -> Review: Một học viên có nhiều đánh giá
    User.hasMany(Review, {onDelete: 'CASCADE'});
    Review.belongsTo(User);

    // Course <-> Tag: Khóa học có nhiều nhãn (nhiều-nhiều)
    Course.belongsToMany(Tag, {through: 'CourseTag', onDelete: 'CASCADE'});
    Tag.belongsToMany(Course, {through: 'CourseTag', onDelete: 'CASCADE'});

    return {
        User,
        Instructor,
        Course,
        Module,
        Lesson,
        LessonContent,
        Enrollment,
        Assignment,
        Submission,
        Progress,
        Review,
        Tag,
        CourseInstructor,
        AssignmentCourse,
        AssignmentUser,
        CoursePackage,
        PackageCourseItem,
    };
}
