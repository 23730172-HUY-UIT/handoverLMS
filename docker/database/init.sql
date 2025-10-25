-- Drop tables in reverse order of creation to avoid dependency issues
DROP TABLE IF EXISTS assignment_course;
DROP TABLE IF EXISTS assignment_user;
DROP TABLE IF EXISTS course_instructor;
DROP TABLE IF EXISTS course_tag;
DROP TABLE IF EXISTS submissions;
DROP TABLE IF EXISTS schedules;
DROP TABLE IF EXISTS progress;
DROP TABLE IF EXISTS assignments;
DROP TABLE IF EXISTS package_course_items;
DROP TABLE IF EXISTS course_packages;
DROP TABLE IF EXISTS lesson_content;
DROP TABLE IF EXISTS faqs;
DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS lessons;
DROP TABLE IF EXISTS lessons_content;
DROP TABLE IF EXISTS modules;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS instructors;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS news;
DROP TABLE IF EXISTS tags;

-- Create tables in order of dependency

-- Bảng news: Tin tức
CREATE TABLE news (
  news_id SERIAL PRIMARY KEY,
  title TEXT,
  summary TEXT,
  content JSONB,
  image VARCHAR(255),
  tags TEXT[],
  author VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Bảng users: Người dùng hệ thống
CREATE TABLE users (
  user_id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role VARCHAR(255) NOT NULL DEFAULT 'user',
  name TEXT,
  email TEXT,
  level TEXT,
  title TEXT,
  "position" TEXT,
  start_date TIMESTAMP,
  department VARCHAR(100),
  promotion BOOLEAN DEFAULT FALSE
);

-- Bảng instructors: Giảng viên (nếu cần tách riêng)
CREATE TABLE instructors (
  instructor_id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(user_id),
  name TEXT,
  title TEXT,
  avatar VARCHAR(255),
  bio TEXT
);

-- Bảng courses: Khóa học
CREATE TABLE courses (
  course_id SERIAL PRIMARY KEY,
  title TEXT,
  subtitle TEXT,
  description TEXT,
  image VARCHAR(255),
  level TEXT,
  schedule TEXT,
  duration INTEGER,
  effort TEXT,
  language TEXT,
  certificate BOOLEAN,
  rating FLOAT,
  rating_count INTEGER,
  tags TEXT[],
  skills TEXT[],
  outcomes TEXT[],
  instructor_id INTEGER REFERENCES instructors(instructor_id)
);

-- Bảng modules: Chương/module của khóa học
CREATE TABLE modules (
  module_id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE,
  title TEXT,
  "order" INTEGER
);

-- Bảng lessons: Bài học thuộc module
CREATE TABLE lessons (
  lesson_id SERIAL PRIMARY KEY,
  module_id INTEGER REFERENCES modules(module_id) ON DELETE CASCADE,
  title TEXT,
  duration INTEGER,
  content TEXT
);

CREATE TABLE lesson_content (
 lesson_content_id SERIAL PRIMARY KEY,
  video_url VARCHAR(255),
  slide_url VARCHAR(255),
  pdf_url VARCHAR(255),
  content TEXT,
  lesson_id INTEGER REFERENCES lessons(lesson_id) ON DELETE CASCADE
);

-- Bảng reviews: Đánh giá khóa học
CREATE TABLE reviews (
  review_id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE,
  user_name VARCHAR(255),
  rating FLOAT,
  comment TEXT
);

-- Bảng enrollments: Đăng ký khóa học (user <-> course)
CREATE TABLE enrollments (
  enrollment_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
  enrollment_date TIMESTAMP,
  status TEXT
);

-- Bảng CourseInstructor: Giảng viên dạy khóa học (user <-> course)
CREATE TABLE course_instructor (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE
);

-- Bảng tags: Nhãn cho khóa học
CREATE TABLE tags (
  tag_id SERIAL PRIMARY KEY,
  tag_name TEXT
);

-- Bảng CourseTag: Liên kết khóa học với nhãn (course <-> tag)
CREATE TABLE course_tag (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE,
  tag_id INTEGER REFERENCES tags(tag_id) ON DELETE CASCADE
);

-- Bảng faqs: Câu hỏi thường gặp
CREATE TABLE faqs (
  faq_id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE,
  question TEXT,
  answer TEXT
);

-- Bảng lesson_content: Nội dung chi tiết của bài học
CREATE TABLE lesson_content (
  lesson_content_id SERIAL PRIMARY KEY,
  lesson_id INTEGER UNIQUE,
  video_url VARCHAR(255),
  slide_url VARCHAR(255),
  pdf_url VARCHAR(255),
  content TEXT,
  FOREIGN KEY (lesson_id) REFERENCES lessons(lesson_id) ON DELETE CASCADE
);

-- Bảng course_packages: Gói khóa học (mở rộng để lưu instructor, image, price, level, featured)
CREATE TABLE course_packages (
  course_package_id SERIAL PRIMARY KEY,
  title TEXT,
  description TEXT,
  course_ids INTEGER[],
  instructor_id INTEGER REFERENCES instructors(instructor_id),
  image VARCHAR(255),
  price FLOAT DEFAULT 0,
  level TEXT,
  featured BOOLEAN DEFAULT FALSE
);

-- Bảng trung gian package_course_items: ánh xạ các khóa học trong gói (cho phép order và metadata)
CREATE TABLE package_course_items (
  id SERIAL PRIMARY KEY,
  course_package_id INTEGER NOT NULL REFERENCES course_packages(course_package_id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
  "order" INTEGER DEFAULT 0,
  UNIQUE (course_package_id, course_id)
);

-- Index giúp truy vấn theo owner/instructor nhanh hơn
CREATE INDEX IF NOT EXISTS idx_course_packages_instructor_id ON course_packages(instructor_id);

-- Bảng assignments: Bài tập thuộc bài học
CREATE TABLE assignments (
  assignment_id SERIAL PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES lessons(lesson_id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  due_date TIMESTAMP,
  max_score INTEGER
);

-- Bảng AssignmentCourse: Bài tập liên kết với khóa học (assignment <-> course)
CREATE TABLE assignment_course (
  id SERIAL PRIMARY KEY,
  assignment_id INTEGER REFERENCES assignments(assignment_id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE
);

-- Bảng AssignmentUser: Bài tập giao cho học viên (assignment <-> user)
CREATE TABLE assignment_user (
  id SERIAL PRIMARY KEY,
  assignment_id INTEGER REFERENCES assignments(assignment_id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE
);

-- Bảng submissions: Bài nộp của học viên
CREATE TABLE submissions (
  submission_id SERIAL PRIMARY KEY,
  assignment_id INTEGER NOT NULL REFERENCES assignments(assignment_id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  submitted_at TIMESTAMP,
  score INTEGER,
  feedback TEXT
);

-- Bảng progress: Tiến độ học tập
CREATE TABLE progress (
  progress_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  lesson_id INTEGER NOT NULL REFERENCES lessons(lesson_id) ON DELETE CASCADE,
  assignment_id INTEGER REFERENCES assignments(assignment_id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE,
  completed BOOLEAN,
  "timestamp" TIMESTAMP
);

-- Bảng schedules: Lịch học
CREATE TABLE schedules (
  schedule_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
  scheduled_date TIMESTAMP,
  note TEXT
);
