import express from 'express';
import {
    getPackages,
    createPackage,
    updatePackage,
    deletePackage,
    getPackage
} from '../controllers/packageController.js';
import {authenticateJWT} from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPackages);
router.get('/:id', getPackage);
router.post('/', authenticateJWT, createPackage);
router.put('/:id', authenticateJWT, updatePackage);
router.delete('/:id', authenticateJWT, deletePackage);

export default router;
