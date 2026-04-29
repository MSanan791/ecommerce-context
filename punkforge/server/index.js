import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import chatRoutes from './routes/chatRoutes.js';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import buildRoutes from './routes/buildRoutes.js';

// Load environment variables (we'll use this for DB credentials later)
dotenv.config();

// Initialize the Express application
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
// 1. Enable CORS so the React client (Port 5173) can make requests to this server
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// 2. Parse incoming JSON payloads from HTTP requests
app.use(express.json());

// routes
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/builds', buildRoutes);
// 3. connecting DB

connectDB();

// A basic health-check route to ensure the server is alive
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'PunkForge Server is running!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is listening on http://localhost:${PORT}`);
});