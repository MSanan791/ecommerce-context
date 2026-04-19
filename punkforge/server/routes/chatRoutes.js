import express from 'express';
import { handleChatMessage } from '../controllers/chatController.js';

const router = express.Router();

// Define the POST endpoint
router.post('/', handleChatMessage);

export default router;