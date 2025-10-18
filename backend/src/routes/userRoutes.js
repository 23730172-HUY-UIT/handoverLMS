import express from 'express';
import { registerUser, loginUser, getUsersByRole, getAllUsers, updateUserByAdmin } from '../controllers/userController.js';
import { authenticateJWT } from '../middleware/auth.js';

const router = express.Router();


// Middleware xác thực admin (giả sử đã có, nếu chưa thì cần bổ sung)
const requireAdmin = (req, res, next) => {
	if (!req.user || req.user.role !== 'admin') {
		return res.status(403).json({ error: 'Forbidden: Admin only' });
	}
	next();
};

router.post('/register', registerUser);
router.post('/login', loginUser);
// API cho admin lấy danh sách user theo role

// Lấy tất cả user (admin)
router.get('/all', authenticateJWT, requireAdmin, getAllUsers);

// Admin cập nhật trạng thái, quyền, level, title cho user
router.put('/:id', authenticateJWT, requireAdmin, updateUserByAdmin);

router.get('/by-role', authenticateJWT, requireAdmin, getUsersByRole);

export default router;
