import express from 'express';
import { getAllNews, getNewsById, createNews, updateNews, deleteNews, isAdmin } from '../controllers/newsController.js';
import { authenticateJWT } from '../middleware/auth.js';

const router = express.Router();

// Lấy tất cả news
router.get('/', getAllNews);
// Lấy chi tiết news theo id
router.get('/:id', getNewsById);

// Tạo mới news (admin)
router.post('/', authenticateJWT, isAdmin, createNews);
// Sửa news (admin)
router.put('/:id', authenticateJWT, isAdmin, updateNews);
// Xóa news (admin)
router.delete('/:id', authenticateJWT, isAdmin, deleteNews);

export default router;
