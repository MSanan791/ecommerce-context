import Build from '../models/Build.js';

export const saveBuild = async (req, res) => {
    try {
        const { name, components, totalPrice } = req.body;
        const userId = req.user.id; // Comes from the verifyToken middleware

        const newBuild = await Build.create({
            userId,
            name: name || `Architecture Model ${Math.floor(Math.random() * 1000)}`,
            totalPrice,
            components
        });

        res.status(201).json({ message: "Build successfully archived.", build: newBuild });
    } catch (error) {
        console.error("❌ Save Build Error:", error);
        res.status(500).json({ error: "Failed to archive architecture." });
    }
};

export const getUserBuilds = async (req, res) => {
    try {
        const userId = req.user.id; // From the verifyToken middleware
        
        // Fetch all builds belonging to this user, newest first
        const builds = await Build.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json(builds);
    } catch (error) {
        console.error("❌ Fetch Builds Error:", error);
        res.status(500).json({ error: "Failed to retrieve architecture archives." });
    }
};