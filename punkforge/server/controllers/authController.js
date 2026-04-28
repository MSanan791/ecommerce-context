import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import User from '../models/User.js';

export const register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        // Sequelize handles the INSERT query
        const newUser = await User.create({ username, email, password });
        res.status(201).json(newUser);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

export const login = async (req, res) => {
    // Destructure both email and password from the request body
    const { email, password } = req.body; 

    try {
        // Find the user by email using Sequelize
        const user = await User.findOne({ where: { email } });
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Compare the provided password with the hashed password in the DB
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        console.log("🔑 Secret during LOGIN:", process.env.JWT_SECRET);
        // Generate a JWT token if the password is correct
        const token = jwt.sign(
            { id: user.id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );
        
    
        
        res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};