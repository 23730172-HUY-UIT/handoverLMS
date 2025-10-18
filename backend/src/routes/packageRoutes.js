import express from 'express';
import { getPackages, createPackage, updatePackage, deletePackage } from '../controllers/packageController.js';
import { authenticateJWT } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPackages);
router.post('/', authenticateJWT, createPackage);
router.put('/:id', authenticateJWT, updatePackage);
router.delete('/:id', authenticateJWT, deletePackage);

export default router;
