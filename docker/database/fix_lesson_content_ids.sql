-- Script cập nhật lesson_content.lesson_id cho đúng với lessons.id thực tế
-- Giả sử lessons được tạo theo thứ tự, mỗi module có 2 lesson, module_id tăng dần
-- Cập nhật lại lesson_content cho đúng id thực tế

-- Xóa dữ liệu cũ để tránh trùng lặp
TRUNCATE TABLE lesson_content RESTART IDENTITY CASCADE;

-- Thêm lại dữ liệu lesson_content với lesson_id đúng (theo thứ tự lessons.id)
INSERT INTO lesson_content (lesson_id, content, video_url, slide_url, pdf_url) VALUES
  ((SELECT id FROM lessons WHERE title = 'Welcome & Course Overview'), 'Welcome to the course! Overview of what you will learn.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Why Communication Matters'), 'Why communication matters in life and work.', NULL, 'https://example.com/slide-why-comm.pdf', NULL),
  ((SELECT id FROM lessons WHERE title = 'Active Listening'), 'Active listening techniques and exercises.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Public Speaking'), 'Public speaking: tips and practice.', NULL, NULL, 'https://example.com/public-speaking.pdf'),
  ((SELECT id FROM lessons WHERE title = 'What is Leadership?'), 'What is leadership? Key concepts.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Leadership Styles'), 'Different leadership styles explained.', NULL, 'https://example.com/leadership-styles.pdf', NULL),
  ((SELECT id FROM lessons WHERE title = 'Building Teams'), 'Building effective teams.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Motivating Others'), 'How to motivate others in your team.', NULL, NULL, 'https://example.com/motivation.pdf'),
  ((SELECT id FROM lessons WHERE title = 'Time Audit'), 'Time audit: how to track your time.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Prioritization'), 'Prioritization methods for productivity.', NULL, 'https://example.com/prioritization.pdf', NULL),
  ((SELECT id FROM lessons WHERE title = 'Productivity Apps'), 'Productivity apps: overview and demo.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Goal Setting'), 'Goal setting: how to set and achieve goals.', NULL, NULL, 'https://example.com/goal-setting.pdf'),
  ((SELECT id FROM lessons WHERE title = 'Understanding Emotions'), 'Understanding emotions and their impact.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Self-Regulation'), 'Self-regulation strategies.', NULL, 'https://example.com/self-regulation.pdf', NULL),
  ((SELECT id FROM lessons WHERE title = 'Empathy'), 'Empathy: why it matters.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Social Skills'), 'Social skills for success.', NULL, NULL, 'https://example.com/social-skills.pdf'),
  ((SELECT id FROM lessons WHERE title = 'Critical Thinking Overview'), 'Critical thinking overview and key skills.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Logical Fallacies'), 'Logical fallacies and how to avoid them.', NULL, 'https://example.com/logical-fallacies.pdf', NULL),
  ((SELECT id FROM lessons WHERE title = 'Problem Analysis'), 'Problem analysis: breaking down complex issues.', 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', NULL, NULL),
  ((SELECT id FROM lessons WHERE title = 'Creative Solutions'), 'Creative solutions: thinking outside the box.', NULL, NULL, 'https://example.com/creative-solutions.pdf');
