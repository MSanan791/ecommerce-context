import express from 'express';
import { getProfile } from '../controllers/userController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// This route is now protected. You cannot access it without a valid token.
router.get('/profile', verifyToken, getProfile);

export default router;