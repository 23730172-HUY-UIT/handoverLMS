-- Sample news data with flexible content (JSONB)
INSERT INTO news (title, summary, content, image, tags, author)
VALUES
(
  'Elite Training Platform Ra mắt!',
  'Nền tảng đào tạo trực tuyến Elite Training chính thức ra mắt với nhiều tính năng mới.',
  '[{"type":"heading","level":2,"text":"Chào mừng đến với Elite Training!"},
    {"type":"paragraph","text":"Nền tảng đào tạo trực tuyến Elite Training đã chính thức ra mắt vào tháng 10/2025."},
    {"type":"image","src":"https://example.com/launch.jpg","caption":"Giao diện mới của Elite Training"},
    {"type":"list","style":"bullet","items":["Hơn 100 khóa học chất lượng","Tích hợp AI hỗ trợ học tập","Giao diện thân thiện, hiện đại"]},
    {"type":"paragraph","text":"Hãy đăng ký tài khoản để trải nghiệm ngay hôm nay!"}
  ]'::jsonb,
  'https://example.com/launch-thumb.jpg',
  ARRAY['ra-mat','platform','update'],
  'Admin'
),
(
  'Cập nhật: Thêm chức năng học nhóm',
  'Elite Training bổ sung tính năng học nhóm, giúp học viên trao đổi dễ dàng hơn.',
  '[{"type":"heading","level":3,"text":"Tính năng học nhóm"},
    {"type":"paragraph","text":"Giờ đây bạn có thể tạo nhóm học, mời bạn bè cùng tham gia và thảo luận trực tiếp trên nền tảng."},
    {"type":"image","src":"https://example.com/group.jpg","caption":"Giao diện nhóm học"},
    {"type":"list","style":"number","items":["Tạo nhóm riêng tư","Mời thành viên","Chia sẻ tài liệu"]}
  ]'::jsonb,
  'https://example.com/group-thumb.jpg',
  ARRAY['update','group','feature'],
  'Admin'
),
(
  'Workshop: Kỹ năng thuyết trình chuyên nghiệp',
  'Tham gia workshop để nâng cao kỹ năng thuyết trình trước đám đông.',
  '[{"type":"heading","level":2,"text":"Workshop Thuyết Trình"},
    {"type":"paragraph","text":"Chương trình dành cho mọi đối tượng muốn cải thiện khả năng nói trước công chúng."},
    {"type":"image","src":"https://example.com/presentation.jpg","caption":"Không khí workshop"},
    {"type":"list","style":"bullet","items":["Thực hành trực tiếp","Nhận phản hồi từ chuyên gia","Chứng nhận hoàn thành"]}
  ]'::jsonb,
  'https://example.com/presentation-thumb.jpg',
  ARRAY['workshop','presentation','skill'],
  'Alice Nguyen'
),
(
  'Elite Training hợp tác cùng Đại học Quốc gia',
  'Ký kết hợp tác đào tạo kỹ năng mềm với Đại học Quốc gia.',
  '[{"type":"heading","level":2,"text":"Hợp tác chiến lược"},
    {"type":"paragraph","text":"Elite Training và Đại học Quốc gia cùng phát triển chương trình đào tạo kỹ năng mềm cho sinh viên."},
    {"type":"image","src":"https://example.com/university.jpg","caption":"Lễ ký kết hợp tác"},
    {"type":"list","style":"number","items":["Phát triển chương trình mới","Đào tạo giảng viên","Tổ chức sự kiện"]}
  ]'::jsonb,
  'https://example.com/university-thumb.jpg',
  ARRAY['partnership','university','event'],
  'Tran Thi B'
);




-- USERS
INSERT INTO users (user_id, username, password, role, name, email, level, title, position, start_date)
VALUES
  (1, 'admin', 'adminpass', 'admin', 'Admin User', 'admin@example.com', 'A', 'System Admin', 'Manager', '2025-01-01'),
  (2, 'john', 'johnpass', 'user', 'John Doe', 'john@example.com', 'B', 'Learner', 'Staff', '2025-02-01'),
  (3, 'jane', 'janepass', 'user', 'Jane Smith', 'jane@example.com', 'C', 'Learner', 'Staff', '2025-03-01'),
  (4, 'alice', 'alicepass', 'user', 'Alice Nguyen', 'alice@example.com', 'B', 'Instructor', 'Trainer', '2025-04-01'),
  (5, 'bob', 'bobpass', 'user', 'Bob Tran', 'bob@example.com', 'C', 'Instructor', 'Trainer', '2025-05-01'),
  (6, 'minh', 'minhpass', 'user', 'Minh Pham', 'minh@example.com', 'B', 'Learner', 'Staff', '2025-06-01'),
  (7, 'hoa', 'hoapass', 'user', 'Hoa Le', 'hoa@example.com', 'C', 'Instructor', 'Trainer', '2025-07-01'),
  (8, 'quang', 'quangpass', 'user', 'Quang Vu', 'quang@example.com', 'B', 'Learner', 'Staff', '2025-08-01'),
  (101, 'nguyenvana', 'pass101', 'instructor', 'Nguyen Van A', 'nguyenvana@example.com', NULL, 'Senior Trainer', 'Trainer', '2025-01-10'),
  (102, 'tranthib', 'pass102', 'instructor', 'Tran Thi B', 'tranthib@example.com', NULL, 'Life Coach', 'Trainer', '2025-01-11'),
  (103, 'levanc', 'pass103', 'instructor', 'Le Van C', 'levanc@example.com', NULL, 'Motivational Speaker', 'Trainer', '2025-01-12'),
  (104, 'phamquangd', 'pass104', 'instructor', 'Pham Quang D', 'phamquangd@example.com', NULL, 'HR Manager', 'Trainer', '2025-01-13'),
  (105, 'hoangmaie', 'pass105', 'instructor', 'Hoang Mai E', 'hoangmaie@example.com', NULL, 'Soft Skills Coach', 'Trainer', '2025-01-14'),
  (106, 'vuminhf', 'pass106', 'instructor', 'Vu Minh F', 'vuminhf@example.com', NULL, 'Productivity Trainer', 'Trainer', '2025-01-15'),
  (107, 'nguyentuang', 'pass107', 'instructor', 'Nguyen Tuan G', 'nguyentuang@example.com', NULL, 'EQ Specialist', 'Trainer', '2025-01-16'),
  (108, 'lethih', 'pass108', 'instructor', 'Le Thi H', 'lethih@example.com', NULL, 'Branding Expert', 'Trainer', '2025-01-17'),
  (109, 'tranvani', 'pass109', 'instructor', 'Tran Van I', 'tranvani@example.com', NULL, 'Negotiation Coach', 'Trainer', '2025-01-18'),
  (110, 'phamthij', 'pass110', 'instructor', 'Pham Thi J', 'phamthij@example.com', NULL, 'Finance Mentor', 'Trainer', '2025-01-19'),
  (111, 'nguyenminhk', 'pass111', 'instructor', 'Nguyen Minh K', 'nguyenminhk@example.com', NULL, 'Workshop Facilitator', 'Trainer', '2025-01-20'),
  (112, 'lehoal', 'pass112', 'instructor', 'Le Hoa L', 'lehoal@example.com', NULL, 'University Lecturer', 'Trainer', '2025-01-21');

-- INSTRUCTORS
INSERT INTO instructors (instructor_id, name, title, avatar, bio) VALUES
  (1, 'Nguyen Van A', 'Senior Trainer', 'https://randomuser.me/api/portraits/men/1.jpg', 'Expert in personal development and leadership.'),
  (2, 'Tran Thi B', 'Life Coach', 'https://randomuser.me/api/portraits/women/2.jpg', 'Specialist in communication and soft skills.'),
  (3, 'Le Van C', 'Motivational Speaker', 'https://randomuser.me/api/portraits/men/3.jpg', 'Inspires people to unlock their potential.'),
  (4, 'Pham Quang D', 'HR Manager', 'https://randomuser.me/api/portraits/men/4.jpg', 'HR and organizational development expert.'),
  (5, 'Hoang Mai E', 'Soft Skills Coach', 'https://randomuser.me/api/portraits/women/5.jpg', 'Coach in soft skills and communication.'),
  (6, 'Vu Minh F', 'Productivity Trainer', 'https://randomuser.me/api/portraits/men/6.jpg', 'Trainer in time management and productivity.'),
  (7, 'Nguyen Tuan G', 'EQ Specialist', 'https://randomuser.me/api/portraits/men/7.jpg', 'Emotional intelligence and leadership.'),
  (8, 'Le Thi H', 'Branding Expert', 'https://randomuser.me/api/portraits/women/8.jpg', 'Personal branding and career development.'),
  (9, 'Tran Van I', 'Negotiation Coach', 'https://randomuser.me/api/portraits/men/9.jpg', 'Negotiation and business skills.'),
  (10, 'Pham Thi J', 'Finance Mentor', 'https://randomuser.me/api/portraits/women/10.jpg', 'Personal finance and budgeting.'),
  (11, 'Nguyen Minh K', 'Workshop Facilitator', 'https://randomuser.me/api/portraits/men/11.jpg', 'Facilitator for presentation and public speaking workshops.'),
  (12, 'Le Hoa L', 'University Lecturer', 'https://randomuser.me/api/portraits/women/12.jpg', 'Lecturer at National University, specializes in soft skills.');

-- Cập nhật instructors.user_id để liên kết với user accounts vừa tạo
UPDATE instructors SET user_id = 101 WHERE instructor_id = 1;
UPDATE instructors SET user_id = 102 WHERE instructor_id = 2;
UPDATE instructors SET user_id = 103 WHERE instructor_id = 3;
UPDATE instructors SET user_id = 104 WHERE instructor_id = 4;
UPDATE instructors SET user_id = 105 WHERE instructor_id = 5;
UPDATE instructors SET user_id = 106 WHERE instructor_id = 6;
UPDATE instructors SET user_id = 107 WHERE instructor_id = 7;
UPDATE instructors SET user_id = 108 WHERE instructor_id = 8;
UPDATE instructors SET user_id = 109 WHERE instructor_id = 9;
UPDATE instructors SET user_id = 110 WHERE instructor_id = 10;
UPDATE instructors SET user_id = 111 WHERE instructor_id = 11;
UPDATE instructors SET user_id = 112 WHERE instructor_id = 12;

-- COURSES (20 khoá học, instructor_id từ 1-10)
INSERT INTO courses (course_id, title, subtitle, description, image, level, schedule, duration, effort, language, certificate, rating, rating_count, tags, skills, outcomes, instructor_id)
VALUES
  (1, 'Effective Communication', 'Unlock Your Voice', 'Master the art of communication for personal and professional success.', 'https://img.freepik.com/free-vector/communication.jpg', 'Beginner', 'Flexible', 4, '2-3 hours/week', 'English', true, 4.7, 320, ARRAY['Communication','Soft Skills'], ARRAY['Active Listening','Public Speaking'], ARRAY['Communicate confidently','Present ideas clearly'], 1),
  (2, 'Leadership Essentials', 'Lead with Impact', 'Develop leadership skills to inspire and motivate teams.', 'https://img.freepik.com/free-vector/leadership.jpg', 'Intermediate', 'Flexible', 6, '3-4 hours/week', 'English', true, 4.8, 410, ARRAY['Leadership','Teamwork'], ARRAY['Decision Making','Team Building'], ARRAY['Lead teams','Make effective decisions'], 2),
  (3, 'Time Management Mastery', 'Boost Productivity', 'Learn proven techniques to manage your time and boost productivity.', 'https://img.freepik.com/free-vector/time-management.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.6, 210, ARRAY['Time Management','Productivity'], ARRAY['Prioritization','Goal Setting'], ARRAY['Manage time efficiently','Set achievable goals'], 3),
  (4, 'Emotional Intelligence', 'EQ for Success', 'Enhance your emotional intelligence for better relationships and career growth.', 'https://img.freepik.com/free-vector/emotional-intelligence.jpg', 'Beginner', 'Flexible', 5, '2-3 hours/week', 'English', true, 4.9, 500, ARRAY['Emotional Intelligence','Self Awareness'], ARRAY['Empathy','Self-Regulation'], ARRAY['Understand emotions','Build strong relationships'], 4),
  (5, 'Critical Thinking', 'Think Smart', 'Sharpen your critical thinking and problem-solving skills.', 'https://img.freepik.com/free-vector/critical-thinking.jpg', 'Intermediate', 'Flexible', 4, '2-3 hours/week', 'English', true, 4.7, 180, ARRAY['Critical Thinking','Problem Solving'], ARRAY['Analysis','Logic'], ARRAY['Solve problems logically','Analyze situations'], 5),
  (6, 'Personal Branding', 'Stand Out', 'Build a strong personal brand to advance your career.', 'https://img.freepik.com/free-vector/personal-branding.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.5, 150, ARRAY['Branding','Career'], ARRAY['Self-Marketing','Networking'], ARRAY['Create personal brand','Expand network'], 6),
  (7, 'Goal Setting Strategies', 'Achieve More', 'Set and achieve meaningful goals in life and work.', 'https://img.freepik.com/free-vector/goal-setting.jpg', 'Beginner', 'Flexible', 2, '1-2 hours/week', 'English', true, 4.6, 120, ARRAY['Goal Setting','Motivation'], ARRAY['Planning','Tracking'], ARRAY['Set clear goals','Track progress'], 7),
  (8, 'Stress Management', 'Stay Calm', 'Learn to manage stress and maintain balance in life.', 'https://img.freepik.com/free-vector/stress-management.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.8, 200, ARRAY['Stress Management','Wellness'], ARRAY['Relaxation','Mindfulness'], ARRAY['Reduce stress','Practice mindfulness'], 8),
  (9, 'Negotiation Skills', 'Win-Win Solutions', 'Master negotiation techniques for business and life.', 'https://img.freepik.com/free-vector/negotiation.jpg', 'Intermediate', 'Flexible', 4, '2-3 hours/week', 'English', true, 4.7, 170, ARRAY['Negotiation','Business'], ARRAY['Persuasion','Conflict Resolution'], ARRAY['Negotiate effectively','Resolve conflicts'], 9),
  (10, 'Teamwork Fundamentals', 'Collaborate Better', 'Develop teamwork skills for successful group projects.', 'https://img.freepik.com/free-vector/teamwork.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.6, 140, ARRAY['Teamwork','Collaboration'], ARRAY['Cooperation','Communication'], ARRAY['Work in teams','Communicate in groups'], 10),
  (11, 'Self-Motivation', 'Drive Your Success', 'Unlock your inner motivation to achieve your goals.', 'https://img.freepik.com/free-vector/self-motivation.jpg', 'Beginner', 'Flexible', 2, '1-2 hours/week', 'English', true, 4.5, 110, ARRAY['Motivation','Personal Growth'], ARRAY['Self-Discipline','Goal Setting'], ARRAY['Stay motivated','Achieve goals'], 1),
  (12, 'Conflict Resolution', 'Peaceful Solutions', 'Learn to resolve conflicts constructively.', 'https://img.freepik.com/free-vector/conflict-resolution.jpg', 'Intermediate', 'Flexible', 3, '2 hours/week', 'English', true, 4.7, 130, ARRAY['Conflict Resolution','Communication'], ARRAY['Negotiation','Empathy'], ARRAY['Resolve conflicts','Communicate calmly'], 2),
  (13, 'Creativity Boost', 'Think Outside the Box', 'Enhance your creativity for personal and professional growth.', 'https://img.freepik.com/free-vector/creativity.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.8, 160, ARRAY['Creativity','Innovation'], ARRAY['Idea Generation','Problem Solving'], ARRAY['Generate ideas','Innovate solutions'], 3),
  (14, 'Decision Making', 'Make Smart Choices', 'Improve your decision-making skills for better outcomes.', 'https://img.freepik.com/free-vector/decision-making.jpg', 'Intermediate', 'Flexible', 4, '2-3 hours/week', 'English', true, 4.6, 125, ARRAY['Decision Making','Analysis'], ARRAY['Critical Thinking','Logic'], ARRAY['Make decisions','Analyze options'], 4),
  (15, 'Work-Life Balance', 'Live Well', 'Achieve a healthy balance between work and life.', 'https://img.freepik.com/free-vector/work-life-balance.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.7, 140, ARRAY['Work-Life Balance','Wellness'], ARRAY['Time Management','Mindfulness'], ARRAY['Balance work and life','Reduce burnout'], 5),
  (16, 'Public Speaking', 'Speak with Confidence', 'Overcome fear and speak confidently in public.', 'https://img.freepik.com/free-vector/public-speaking.jpg', 'Beginner', 'Flexible', 4, '2-3 hours/week', 'English', true, 4.9, 220, ARRAY['Public Speaking','Communication'], ARRAY['Presentation','Confidence'], ARRAY['Speak publicly','Present ideas'], 6),
  (17, 'Networking Skills', 'Expand Your Circle', 'Build and maintain professional relationships.', 'https://img.freepik.com/free-vector/networking.jpg', 'Beginner', 'Flexible', 3, '2 hours/week', 'English', true, 4.5, 100, ARRAY['Networking','Career'], ARRAY['Relationship Building','Communication'], ARRAY['Network effectively','Build relationships'], 7),
  (18, 'Personal Finance', 'Manage Your Money', 'Learn to manage personal finances and budgeting.', 'https://img.freepik.com/free-vector/personal-finance.jpg', 'Beginner', 'Flexible', 4, '2-3 hours/week', 'English', true, 4.6, 130, ARRAY['Finance','Budgeting'], ARRAY['Saving','Spending'], ARRAY['Manage money','Create budget'], 8),
  (19, 'Mindfulness Practice', 'Be Present', 'Practice mindfulness for mental clarity and focus.', 'https://img.freepik.com/free-vector/mindfulness.jpg', 'Beginner', 'Flexible', 2, '1-2 hours/week', 'English', true, 4.8, 150, ARRAY['Mindfulness','Wellness'], ARRAY['Meditation','Focus'], ARRAY['Practice mindfulness','Improve focus'], 9),
  (20, 'Personal Growth', 'Unlock Your Potential', 'A journey to self-discovery and personal development.', 'https://img.freepik.com/free-vector/personal-growth.jpg', 'Beginner', 'Flexible', 5, '2-3 hours/week', 'English', true, 4.9, 210, ARRAY['Personal Growth','Self-Development'], ARRAY['Self-Reflection','Goal Setting'], ARRAY['Grow personally','Set life goals'], 10),
  (21, 'Presentation Skills', 'Speak to Inspire', 'Nâng cao kỹ năng thuyết trình và truyền cảm hứng.', 'https://img.freepik.com/free-vector/presentation.jpg', 'Intermediate', 'Weekend', 2, '3 hours/week', 'Vietnamese', true, 4.8, 90, ARRAY['Presentation','Public Speaking'], ARRAY['Storytelling','Confidence'], ARRAY['Thuyết trình tự tin','Truyền cảm hứng'], 11),
  (22, 'Soft Skills for Students', 'Grow with Skills', 'Chương trình kỹ năng mềm dành cho sinh viên.', 'https://img.freepik.com/free-vector/student-skills.jpg', 'Beginner', 'Weekdays', 4, '2 hours/week', 'Vietnamese', true, 4.7, 120, ARRAY['Soft Skills','Student'], ARRAY['Teamwork','Communication'], ARRAY['Làm việc nhóm','Giao tiếp hiệu quả'], 12);

-- COURSE PACKAGES (3 gói khoá học) - cập nhật để tương thích với schema mở rộng
INSERT INTO course_packages (course_package_id, title, description, course_ids, instructor_id, image, price, level, featured)
VALUES
  (1, 'Soft Skills Mastery', 'Gói kỹ năng mềm toàn diện', ARRAY[1,5,13,16], 4, 'https://example.com/softskills.jpg', 199.0, 'Intermediate', false),
  (2, 'Leadership & EQ', 'Gói lãnh đạo và trí tuệ cảm xúc', ARRAY[2,4,14,7], 5, 'https://example.com/leadership.jpg', 299.0, 'Advanced', true),
  (3, 'Productivity Boost', 'Gói tăng hiệu suất cá nhân', ARRAY[3,6,9,18], 6, 'https://example.com/productivity.jpg', 149.0, 'Beginner', false);

-- PackageCourseItems: ánh xạ khóa học trong từng gói và thứ tự học
INSERT INTO package_course_items (course_package_id, course_id, "order") VALUES
  (1, 1, 1), (1, 5, 2), (1, 13, 3), (1, 16, 4),
  (2, 2, 1), (2, 4, 2), (2, 14, 3), (2, 7, 4),
  (3, 3, 1), (3, 6, 2), (3, 9, 3), (3, 18, 4);

INSERT INTO reviews (course_id, user_name, rating, comment) VALUES
	(1, 'Alice', 5, 'Very practical and easy to follow.'),
	(1, 'Bob', 4, 'Helped me improve my communication.'),
	(2, 'Carol', 5, 'Great leadership insights!'),
	(2, 'David', 5, 'Loved the teamwork module.'),
	(3, 'Eve', 4, 'Useful time management tips.'),
	(3, 'Frank', 5, 'Boosted my productivity.'),
	(21, 'Minh', 5, 'Giảng viên hướng dẫn rất nhiệt tình.'),
	(21, 'Hoa', 4, 'Nội dung thực tế, dễ áp dụng.'),
	(22, 'Quang', 5, 'Khóa học giúp mình tự tin hơn khi làm việc nhóm.'),
	(22, 'Alice', 4, 'Giáo trình phù hợp cho sinh viên.');

-- Sample FAQs for first 2 courses

-- MODULES & LESSONS (each course: 2 modules, each module: 2 lessons)
-- IDs are set manually for referential integrity
INSERT INTO modules (module_id, course_id, title, "order") VALUES
  (1, 1, 'Leadership Basics', 1), (2, 1, 'Advanced Leadership', 2),
  (3, 2, 'Stress Awareness', 1), (4, 2, 'Stress Reduction', 2),
  (5, 3, 'Time Analysis', 1), (6, 3, 'Time Tools', 2),
  (7, 21, 'Kỹ năng chuẩn bị thuyết trình', 1), (8, 21, 'Thực hành thuyết trình', 2),
  (9, 22, 'Kỹ năng giao tiếp', 1), (10, 22, 'Kỹ năng làm việc nhóm', 2);

INSERT INTO lessons (lesson_id, module_id, title, duration, content) VALUES
  (1, 1, 'Introduction to Leadership', 60, 'Content for Introduction to Leadership'),
  (2, 1, 'Leadership Styles', 45, 'Content for Leadership Styles'),
  (3, 2, 'Advanced Leadership Skills', 50, 'Content for Advanced Leadership Skills'),
  (4, 2, 'Leadership in Practice', 55, 'Content for Leadership in Practice'),
  (5, 3, 'Understanding Stress', 40, 'Content for Understanding Stress'),
  (6, 3, 'Stress Triggers', 35, 'Content for Stress Triggers'),
  (7, 4, 'Stress Management Techniques', 50, 'Content for Stress Management Techniques'),
  (8, 4, 'Building Resilience', 45, 'Content for Building Resilience'),
  (9, 5, 'Time Audit', 30, 'Content for Time Audit'),
  (10, 5, 'Setting Priorities', 35, 'Content for Setting Priorities'),
  (11, 6, 'Productivity Tools', 40, 'Content for Productivity Tools'),
  (12, 6, 'Time Blocking', 45, 'Content for Time Blocking'),
  (13, 7, 'Chuẩn bị nội dung thuyết trình', 40, 'Cách xây dựng nội dung thuyết trình hiệu quả.'),
  (14, 7, 'Thiết kế slide chuyên nghiệp', 35, 'Hướng dẫn thiết kế slide thu hút.'),
  (15, 8, 'Thực hành nói trước lớp', 50, 'Thực hành thuyết trình với phản hồi từ giảng viên.'),
  (16, 8, 'Xử lý tình huống khó', 45, 'Kỹ năng xử lý câu hỏi và tình huống bất ngờ.'),
  (17, 9, 'Giao tiếp chủ động', 30, 'Phương pháp giao tiếp hiệu quả trong học tập.'),
  (18, 9, 'Lắng nghe tích cực', 35, 'Kỹ năng lắng nghe và phản hồi.'),
  (19, 10, 'Phân vai trong nhóm', 40, 'Cách phân chia công việc và vai trò trong nhóm.'),
  (20, 10, 'Giải quyết xung đột nhóm', 45, 'Kỹ năng giải quyết mâu thuẫn khi làm việc nhóm.');


INSERT INTO lessons_content (lesson_id, video_url, slide_url, pdf_url, content) VALUES
                                                                                   (1, 'video1.mp4', 'slide1.pdf', 'doc1.pdf', 'Intro to Leadership'),
                                                                                   (2, 'video2.mp4', 'slide2.pdf', 'doc2.pdf', 'Leadership Styles'),
                                                                                   (3, 'video3.mp4', 'slide3.pdf', 'doc3.pdf', 'Leading Teams'),
                                                                                   (4, 'video4.mp4', 'slide4.pdf', 'doc4.pdf', 'Vision & Strategy'),
                                                                                   (5, 'video5.mp4', 'slide5.pdf', 'doc5.pdf', 'Understanding Stress'),
                                                                                   (6, 'video6.mp4', 'slide6.pdf', 'doc6.pdf', 'Stress Symptoms'),
                                                                                   (7, 'video7.mp4', 'slide7.pdf', 'doc7.pdf', 'Relaxation Techniques'),
                                                                                   (8, 'video8.mp4', 'slide8.pdf', 'doc8.pdf', 'Mindfulness Practice'),
                                                                                   (9, 'video9.mp4', 'slide9.pdf', 'doc9.pdf', 'Time Audit'),
                                                                                   (10, 'video10.mp4', 'slide10.pdf', 'doc10.pdf', 'Prioritization'),
                                                                                   (11, 'video11.mp4', 'slide11.pdf', 'doc11.pdf', 'Time Tools Overview'),
                                                                                   (12, 'video12.mp4', 'slide12.pdf', 'doc12.pdf', 'Productivity Hacks'),
                                                                                   (13, 'video13.mp4', 'slide13.pdf', 'doc13.pdf', 'Public Speaking'),
                                                                                   (14, 'video14.mp4', 'slide14.pdf', 'doc14.pdf', 'Body Language'),
                                                                                   (15, 'video15.mp4', 'slide15.pdf', 'doc15.pdf', 'Active Listening'),
                                                                                   (16, 'video16.mp4', 'slide16.pdf', 'doc16.pdf', 'Feedback Practice'),
                                                                                   (17, 'video17.mp4', 'slide17.pdf', 'doc17.pdf', 'Critical Questions'),
                                                                                   (18, 'video18.mp4', 'slide18.pdf', 'doc18.pdf', 'Logical Fallacies'),
                                                                                   (19, 'video19.mp4', 'slide19.pdf', 'doc19.pdf', 'Problem Solving'),
                                                                                   (20, 'video20.mp4', 'slide20.pdf', 'doc20.pdf', 'Reasoning Skills'),
                                                                                   (21, 'video21.mp4', 'slide21.pdf', 'doc21.pdf', 'Team Roles'),
                                                                                   (22, 'video22.mp4', 'slide22.pdf', 'doc22.pdf', 'Team Motivation'),
                                                                                   (23, 'video23.mp4', 'slide23.pdf', 'doc23.pdf', 'Resolving Conflicts'),
                                                                                   (24, 'video24.mp4', 'slide24.pdf', 'doc24.pdf', 'Negotiation Practice'),
                                                                                   (25, 'video25.mp4', 'slide25.pdf', 'doc25.pdf', 'Slide Design'),
                                                                                   (26, 'video26.mp4', 'slide26.pdf', 'doc26.pdf', 'Visual Storytelling'),
                                                                                   (27, 'video27.mp4', 'slide27.pdf', 'doc27.pdf', 'Presentation Delivery'),
                                                                                   (28, 'video28.mp4', 'slide28.pdf', 'doc28.pdf', 'Handling Q&A'),
                                                                                   (29, 'video29.mp4', 'slide29.pdf', 'doc29.pdf', 'Negotiation Basics'),
                                                                                   (30, 'video30.mp4', 'slide30.pdf', 'doc30.pdf', 'Tactics Practice'),
                                                                                   (31, 'video31.mp4', 'slide31.pdf', 'doc31.pdf', 'Win-Win Mindset'),
                                                                                   (32, 'video32.mp4', 'slide32.pdf', 'doc32.pdf', 'Closing Deals'),
                                                                                   (33, 'video33.mp4', 'slide33.pdf', 'doc33.pdf', 'Self Reflection'),
                                                                                   (34, 'video34.mp4', 'slide34.pdf', 'doc34.pdf', 'Emotional Triggers'),
                                                                                   (35, 'video35.mp4', 'slide35.pdf', 'doc35.pdf', 'Empathy in Action'),
                                                                                   (36, 'video36.mp4', 'slide36.pdf', 'doc36.pdf', 'Building Rapport'),
                                                                                   (37, 'video37.mp4', 'slide37.pdf', 'doc37.pdf', 'Types of Conflict'),
                                                                                   (38, 'video38.mp4', 'slide38.pdf', 'doc38.pdf', 'Conflict Dynamics'),
                                                                                   (39, 'video39.mp4', 'slide39.pdf', 'doc39.pdf', 'Resolution Steps'),
                                                                                   (40, 'video40.mp4', 'slide40.pdf', 'doc40.pdf', 'Follow Up'),
                                                                                   (41, 'video41.mp4', 'slide41.pdf', 'doc41.pdf', 'Coaching Mindset'),
                                                                                   (42, 'video42.mp4', 'slide42.pdf', 'doc42.pdf', 'Coaching Tools'),
                                                                                   (43, 'video43.mp4', 'slide43.pdf', 'doc43.pdf', 'Giving Feedback'),
                                                                                   (44, 'video44.mp4', 'slide44.pdf', 'doc44.pdf', 'Receiving Feedback'),
                                                                                   (45, 'video45.mp4', 'slide45.pdf', 'doc45.pdf', 'Decision Models'),
                                                                                   (46, 'video46.mp4', 'slide46.pdf', 'doc46.pdf', 'Case Studies'),
                                                                                   (47, 'video47.mp4', 'slide47.pdf', 'doc47.pdf', 'Judgment Practice'),
                                                                                   (48, 'video48.mp4', 'slide48.pdf', 'doc48.pdf', 'Bias Awareness'),
                                                                                   (49, 'video49.mp4', 'slide49.pdf', 'doc49.pdf', 'Idea Generation'),
                                                                                   (50, 'video50.mp4', 'slide50.pdf', 'doc50.pdf', 'Creative Blocks'),
                                                                                   (51, 'video51.mp4', 'slide51.pdf', 'doc51.pdf', 'Design Thinking'),
                                                                                   (52, 'video52.mp4', 'slide52.pdf', 'doc52.pdf', 'Innovation Practice'),
                                                                                   (53, 'video53.mp4', 'slide53.pdf', 'doc53.pdf', 'Project Planning'),
                                                                                   (54, 'video54.mp4', 'slide54.pdf', 'doc54.pdf', 'Scheduling'),
                                                                                   (55, 'video55.mp4', 'slide55.pdf', 'doc55.pdf', 'Execution Skills'),
                                                                                   (56, 'video56.mp4', 'slide56.pdf', 'doc56.pdf', 'Risk Management'),
                                                                                   (57, 'video57.mp4', 'slide57.pdf', 'doc57.pdf', 'Customer Needs'),
                                                                                   (58, 'video58.mp4', 'slide58.pdf', 'doc58.pdf', 'Service Mindset'),
                                                                                   (59, 'video59.mp4', 'slide59.pdf', 'doc59.pdf', 'Complaint Handling'),
                                                                                   (60, 'video60.mp4', 'slide60.pdf', 'doc60.pdf', 'Customer Delight');

-- TAGS
INSERT INTO tags (tag_id, tag_name) VALUES
  (1, 'Communication'),
  (2, 'Leadership'),
  (3, 'Time Management'),
  (4, 'EQ'),
  (5, 'Productivity'),
  (6, 'Presentation'),
  (7, 'Student');

-- COURSE_TAG (liên kết khoá học với nhãn)
INSERT INTO course_tag (course_id, tag_id) VALUES
  (1, 1), (2, 2), (3, 3), (4, 4), (5, 5),
  (21, 6), (22, 7);

-- COURSE_INSTRUCTOR (liên kết khoá học với giảng viên)
INSERT INTO course_instructor (course_id, user_id) VALUES
  (1, 4), (2, 5),
  (21, 7), (22, 8);

-- ASSIGNMENTS (mỗi bài học có 1 bài tập mẫu)
INSERT INTO assignments (assignment_id, lesson_id, title, description, due_date, max_score) VALUES
  (1, 1, 'Leadership Quiz', 'Quiz on leadership basics', '2025-10-30', 100),
  (2, 5, 'Stress Reflection', 'Write about your stress triggers', '2025-10-31', 100),
  (3, 9, 'Time Audit Report', 'Submit your time audit', '2025-11-01', 100),
  (4, 13, 'Chuẩn bị slide thuyết trình', 'Thiết kế slide cho chủ đề tự chọn', '2025-11-05', 100),
  (5, 17, 'Bài tập giao tiếp nhóm', 'Thực hành giao tiếp trong nhóm nhỏ', '2025-11-06', 100);

-- ASSIGNMENT_COURSE (liên kết bài tập với khoá học)
INSERT INTO assignment_course (assignment_id, course_id) VALUES
  (1, 1), (2, 2), (3, 3),
  (4, 21), (5, 22);

-- ASSIGNMENT_USER (liên kết bài tập với học viên)
INSERT INTO assignment_user (assignment_id, user_id) VALUES
  (1, 2), (2, 3), (3, 2),
  (4, 6), (5, 8);

-- SUBMISSIONS (bài nộp của học viên)
INSERT INTO submissions (submission_id, assignment_id, user_id, submitted_at, score, feedback) VALUES
  (1, 1, 2, '2025-10-22', 95, 'Good job!'),
  (2, 2, 3, '2025-10-22', 88, 'Well done!'),
  (3, 3, 2, '2025-10-22', 90, 'Nice analysis!'),
  (4, 4, 6, '2025-11-02', 98, 'Slide đẹp, nội dung rõ ràng.'),
  (5, 5, 8, '2025-11-03', 92, 'Giao tiếp nhóm tốt, chủ động.');

-- PROGRESS (tiến độ học tập)
INSERT INTO progress (progress_id, user_id, lesson_id, assignment_id, course_id, completed, "timestamp") VALUES
  (1, 2, 1, 1, 1, true, '2025-10-22'),
  (2, 3, 5, 2, 2, true, '2025-10-22'),
  (3, 2, 9, 3, 3, false, '2025-10-22'),
  (4, 6, 13, 4, 21, true, '2025-11-02'),
  (5, 8, 17, 5, 22, true, '2025-11-03');

-- Đồng bộ lại sequence sau khi import dữ liệu
SELECT setval('news_news_id_seq', COALESCE((SELECT MAX(news_id) FROM news), 1));
SELECT setval('users_user_id_seq', COALESCE((SELECT MAX(user_id) FROM users), 1));
SELECT setval('instructors_instructor_id_seq', COALESCE((SELECT MAX(instructor_id) FROM instructors), 1));
SELECT setval('courses_course_id_seq', COALESCE((SELECT MAX(course_id) FROM courses), 1));
SELECT setval('modules_module_id_seq', COALESCE((SELECT MAX(module_id) FROM modules), 1));
SELECT setval('lessons_lesson_id_seq', COALESCE((SELECT MAX(lesson_id) FROM lessons), 1));
SELECT setval('reviews_review_id_seq', COALESCE((SELECT MAX(review_id) FROM reviews), 1));
SELECT setval('enrollments_enrollment_id_seq', COALESCE((SELECT MAX(enrollment_id) FROM enrollments), 1));
SELECT setval('faqs_faq_id_seq', COALESCE((SELECT MAX(faq_id) FROM faqs), 1));
SELECT setval('lesson_content_lesson_content_id_seq', COALESCE((SELECT MAX(lesson_content_id) FROM lesson_content), 1));
SELECT setval('course_packages_course_package_id_seq', COALESCE((SELECT MAX(course_package_id) FROM course_packages), 1));
SELECT setval('package_course_items_id_seq', COALESCE((SELECT MAX(id) FROM package_course_items), 1));
SELECT setval('assignments_assignment_id_seq', COALESCE((SELECT MAX(assignment_id) FROM assignments), 1));
SELECT setval('progress_progress_id_seq', COALESCE((SELECT MAX(progress_id) FROM progress), 1));
SELECT setval('schedules_schedule_id_seq', COALESCE((SELECT MAX(schedule_id) FROM schedules), 1));
SELECT setval('submissions_submission_id_seq', COALESCE((SELECT MAX(submission_id) FROM submissions), 1));
