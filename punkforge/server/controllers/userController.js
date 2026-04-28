import User from '../models/User.js';

export const getProfile = async (req, res) => {
    try {
        // req.user.id was placed here by the verifyToken middleware
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] } // Security: NEVER send the hash to the frontend
        });
        
        if (!user) return res.status(404).json({ message: "Pilot not found." });
        
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};