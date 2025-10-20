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
);




-- USERS
INSERT INTO users (user_id, username, password, role, name, email, level, title, position, start_date)
VALUES
  (1, 'admin', 'adminpass', 'admin', 'Admin User', 'admin@example.com', 'A', 'System Admin', 'Manager', '2025-01-01'),
  (2, 'john', 'johnpass', 'user', 'John Doe', 'john@example.com', 'B', 'Learner', 'Staff', '2025-02-01'),
  (3, 'jane', 'janepass', 'user', 'Jane Smith', 'jane@example.com', 'C', 'Learner', 'Staff', '2025-03-01'),
  (4, 'alice', 'alicepass', 'user', 'Alice Nguyen', 'alice@example.com', 'B', 'Instructor', 'Trainer', '2025-04-01'),
  (5, 'bob', 'bobpass', 'user', 'Bob Tran', 'bob@example.com', 'C', 'Instructor', 'Trainer', '2025-05-01');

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
  (10, 'Pham Thi J', 'Finance Mentor', 'https://randomuser.me/api/portraits/women/10.jpg', 'Personal finance and budgeting.');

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
  (20, 'Personal Growth', 'Unlock Your Potential', 'A journey to self-discovery and personal development.', 'https://img.freepik.com/free-vector/personal-growth.jpg', 'Beginner', 'Flexible', 5, '2-3 hours/week', 'English', true, 4.9, 210, ARRAY['Personal Growth','Self-Development'], ARRAY['Self-Reflection','Goal Setting'], ARRAY['Grow personally','Set life goals'], 10);

-- COURSE PACKAGES (3 gói khoá học)
INSERT INTO course_packages (course_package_id, title, description, course_ids)
VALUES
  (1, 'Soft Skills Mastery', 'Gói kỹ năng mềm toàn diện', ARRAY[1,5,13,16]),
  (2, 'Leadership & EQ', 'Gói lãnh đạo và trí tuệ cảm xúc', ARRAY[2,4,14,7]),
  (3, 'Productivity Boost', 'Gói tăng hiệu suất cá nhân', ARRAY[3,6,9,18]);
INSERT INTO reviews (course_id, user_name, rating, comment) VALUES
	(1, 'Alice', 5, 'Very practical and easy to follow.'),
	(1, 'Bob', 4, 'Helped me improve my communication.'),
	(2, 'Carol', 5, 'Great leadership insights!'),
	(2, 'David', 5, 'Loved the teamwork module.'),
	(3, 'Eve', 4, 'Useful time management tips.'),
	(3, 'Frank', 5, 'Boosted my productivity.');

-- Sample FAQs for first 2 courses

-- MODULES & LESSONS (each course: 2 modules, each module: 2 lessons)
-- IDs are set manually for referential integrity
INSERT INTO modules (module_id, course_id, title) VALUES
  (1, 1, 'Leadership Basics'), (2, 1, 'Advanced Leadership'),
  (3, 2, 'Stress Awareness'), (4, 2, 'Stress Reduction'),
  (5, 3, 'Time Analysis'), (6, 3, 'Time Tools'),
  (7, 4, 'Speaking Skills'), (8, 4, 'Listening Skills'),
  (9, 5, 'Critical Analysis'), (10, 5, 'Logic in Action'),
  (11, 6, 'Team Building'), (12, 6, 'Conflict Resolution'),
  (13, 7, 'Designing Slides'), (14, 7, 'Delivery Skills'),
  (15, 8, 'Negotiation Tactics'), (16, 8, 'Win-Win Mindset'),
  (17, 9, 'Self Awareness'), (18, 9, 'Empathy Skills'),
  (19, 10, 'Conflict Types'), (20, 10, 'Resolution Steps'),
  (21, 11, 'Coaching Basics'), (22, 11, 'Feedback Skills'),
  (23, 12, 'Decision Models'), (24, 12, 'Judgment Practice'),
  (25, 13, 'Idea Generation'), (26, 13, 'Creative Design'),
  (27, 14, 'Project Planning'), (28, 14, 'Execution Skills'),
  (29, 15, 'Customer Needs'), (30, 15, 'Complaint Handling');

INSERT INTO lessons (lesson_id, module_id, title, duration) VALUES
  (1, 1, 'What is Leadership?', 30), (2, 1, 'Leadership Styles', 40),
  (3, 2, 'Leading Teams', 35), (4, 2, 'Vision & Strategy', 45),
  (5, 3, 'Understanding Stress', 30), (6, 3, 'Stress Symptoms', 35),
  (7, 4, 'Relaxation Techniques', 40), (8, 4, 'Mindfulness Practice', 45),
  (9, 5, 'Time Audit', 30), (10, 5, 'Prioritization', 35),
  (11, 6, 'Time Tools Overview', 40), (12, 6, 'Productivity Hacks', 45),
  (13, 7, 'Public Speaking', 30), (14, 7, 'Body Language', 35),
  (15, 8, 'Active Listening', 40), (16, 8, 'Feedback Practice', 45),
  (17, 9, 'Critical Questions', 30), (18, 9, 'Logical Fallacies', 35),
  (19, 10, 'Problem Solving', 40), (20, 10, 'Reasoning Skills', 45),
  (21, 11, 'Team Roles', 30), (22, 11, 'Team Motivation', 35),
  (23, 12, 'Resolving Conflicts', 40), (24, 12, 'Negotiation Practice', 45),
  (25, 13, 'Slide Design', 30), (26, 13, 'Visual Storytelling', 35),
  (27, 14, 'Presentation Delivery', 40), (28, 14, 'Handling Q&A', 45),
  (29, 15, 'Negotiation Basics', 30), (30, 15, 'Tactics Practice', 35),
  (31, 16, 'Win-Win Mindset', 40), (32, 16, 'Closing Deals', 45),
  (33, 17, 'Self Reflection', 30), (34, 17, 'Emotional Triggers', 35),
  (35, 18, 'Empathy in Action', 40), (36, 18, 'Building Rapport', 45),
  (37, 19, 'Types of Conflict', 30), (38, 19, 'Conflict Dynamics', 35),
  (39, 20, 'Resolution Steps', 40), (40, 20, 'Follow Up', 45),
  (41, 21, 'Coaching Mindset', 30), (42, 21, 'Coaching Tools', 35),
  (43, 22, 'Giving Feedback', 40), (44, 22, 'Receiving Feedback', 45),
  (45, 23, 'Decision Models', 30), (46, 23, 'Case Studies', 35),
  (47, 24, 'Judgment Practice', 40), (48, 24, 'Bias Awareness', 45),
  (49, 25, 'Idea Generation', 30), (50, 25, 'Creative Blocks', 35),
  (51, 26, 'Design Thinking', 40), (52, 26, 'Innovation Practice', 45),
  (53, 27, 'Project Planning', 30), (54, 27, 'Scheduling', 35),
  (55, 28, 'Execution Skills', 40), (56, 28, 'Risk Management', 45),
  (57, 29, 'Customer Needs', 30), (58, 29, 'Service Mindset', 35),
  (59, 30, 'Complaint Handling', 40), (60, 30, 'Customer Delight', 45);

INSERT INTO lesson_content (lesson_id, video_url, slide_url, pdf_url, content) VALUES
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
SELECT setval('assignments_assignment_id_seq', COALESCE((SELECT MAX(assignment_id) FROM assignments), 1));
SELECT setval('progress_progress_id_seq', COALESCE((SELECT MAX(progress_id) FROM progress), 1));
SELECT setval('schedules_schedule_id_seq', COALESCE((SELECT MAX(schedule_id) FROM schedules), 1));
SELECT setval('submissions_submission_id_seq', COALESCE((SELECT MAX(submission_id) FROM submissions), 1));

