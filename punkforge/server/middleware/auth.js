import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    // Tokens usually come in the format: "Bearer <token>"
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Access Denied: No token provided." });
    }

    const token = authHeader.split(' ')[1];
    console.log("📦 Token Received:", token);
    
    console.log("🛡️ Secret during VERIFY:", process.env.JWT_SECRET);
    try {
        // Verify the token using your secret from the .env file
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach the decoded payload (which contains the user id) to the request
        req.user = verified; 
        next(); // Proceed to the actual route controller
    } catch (err) {
        res.status(403).json({ message: "Invalid or expired token." });
    }
};