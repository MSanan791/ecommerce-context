import express from 'express';
import { saveBuild, getUserBuilds } from '../controllers/buildController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Only verified pilots can save builds
router.post('/save', verifyToken, saveBuild);
router.get('/', verifyToken, getUserBuilds)

export default router;