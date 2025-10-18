import sequelize from './src/config/sequelize.js';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import courseRoutes from './src/routes/courseRoutes.js';
import testCourseRoutes from './test/testCourseRoutes.js';
import lessonRoutes from './src/routes/lessonRoutes.js';
import uploadRoutes from './src/routes/uploadRoutes.js';
import newsRoutes from './src/routes/newsRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import packageRoutes from './src/routes/packageRoutes.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files for uploaded lesson files
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Upload API
app.use('/api/upload', uploadRoutes);

// Course details (MVC)
app.use('/api/courses', courseRoutes);
// app.use('/api', testCourseRoutes); // Test Route course

// Lesson content
app.use('/api/lessons', lessonRoutes);

// News API
app.use('/api/news', newsRoutes);
// User API
app.use('/api/users', userRoutes);
// Package API
app.use('/api/packages', packageRoutes);

const PORT = process.env.PORT || 4000;

// Kiểm tra kết nối database trước khi khởi động server
sequelize.authenticate()
  .then(() => {
    console.log('Database connection: SUCCESS');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Backend listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection: FAILED');
    console.error(err);
    process.exit(1);
  });

  app.get('/', (req, res) => {
  res.json({ status: 'LMS backend running' });
});

