import express from 'express';
import {  generateBuild, getTrendingMarket } from '../controllers/aiController.js'; // Adjust path if needed
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();



// The NEW build generation route
router.post('/generate-build', verifyToken, generateBuild);
router.get('/market/:category', verifyToken, getTrendingMarket);
export default router;