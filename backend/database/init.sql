-- Drop tables in reverse order of creation to avoid dependency issues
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
DROP TABLE IF EXISTS modules;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS instructors;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS news;

-- Create tables in order of dependency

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
  promotion BOOLEAN
);

CREATE TABLE instructors (
  instructor_id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(user_id),
  name TEXT,
  title TEXT,
  avatar VARCHAR(255),
  bio TEXT
);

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

CREATE TABLE modules (
  module_id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id),
  title TEXT,
  "order" INTEGER
);

CREATE TABLE lessons (
  lesson_id SERIAL PRIMARY KEY,
  module_id INTEGER REFERENCES modules(module_id),
  title TEXT,
  duration INTEGER,
  content TEXT
);

CREATE TABLE reviews (
  review_id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id),
  user_name VARCHAR(255),
  rating FLOAT,
  comment TEXT
);

CREATE TABLE enrollments (
  enrollment_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id),
  course_id INTEGER NOT NULL REFERENCES courses(course_id),
  enrollment_date TIMESTAMP,
  status TEXT
);

CREATE TABLE faqs (
  faq_id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(course_id),
  question TEXT,
  answer TEXT
);

CREATE TABLE lesson_content (
  lesson_content_id SERIAL PRIMARY KEY,
  lesson_id INTEGER REFERENCES lessons(lesson_id) UNIQUE, -- Assuming one content per lesson
  video_url VARCHAR(255),
  slide_url VARCHAR(255),
  pdf_url VARCHAR(255),
  content TEXT
);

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

-- Bảng trung gian để ánh xạ khóa học trong gói (cho phép order và metadata)
CREATE TABLE package_course_items (
  id SERIAL PRIMARY KEY,
  course_package_id INTEGER NOT NULL REFERENCES course_packages(course_package_id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
  "order" INTEGER DEFAULT 0,
  UNIQUE (course_package_id, course_id)
);

-- Index giúp truy vấn theo owner/instructor nhanh hơn
CREATE INDEX IF NOT EXISTS idx_course_packages_instructor_id ON course_packages(instructor_id);

CREATE TABLE assignments (
  assignment_id SERIAL PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES lessons(lesson_id),
  title TEXT,
  description TEXT,
  due_date TIMESTAMP,
  max_score INTEGER
);

CREATE TABLE progress (
  progress_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id),
  lesson_id INTEGER NOT NULL REFERENCES lessons(lesson_id),
  completed BOOLEAN,
  "timestamp" TIMESTAMP
);

CREATE TABLE schedules (
  schedule_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id),
  course_id INTEGER NOT NULL REFERENCES courses(course_id),
  scheduled_date TIMESTAMP,
  note TEXT
);

CREATE TABLE submissions (
  submission_id SERIAL PRIMARY KEY,
  assignment_id INTEGER NOT NULL REFERENCES assignments(assignment_id),
  user_id INTEGER NOT NULL REFERENCES users(user_id),
  submitted_at TIMESTAMP,
  score INTEGER,
  feedback TEXT
);