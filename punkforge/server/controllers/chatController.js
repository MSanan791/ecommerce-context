import axios from 'axios';
import pool from '../config/db.js'; // Your working database connection!

export const handleChatMessage = async (req, res) => {
    // 1. Grab the user's message from the incoming request
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: "Message is required" });
    }

    try {
        console.log(`Sending to Brain: "${message}"`);

        // Forward the message to the Python FastAPI microservice
        const brainResponse = await axios.post('http://127.0.0.1:8000/api/v1/agent', {
            query: message,
            chat_history: []
        });

        // 🔥 NEW: Check if the Brain sent back an error string
        if (brainResponse.data.error) {
            console.error("Brain returned an error:", brainResponse.data.error);
            return res.status(500).json({ error: brainResponse.data.error });
        }

        // Extract the AI's reply and the mocked product data
        const aiReply = brainResponse.data.reply;
        const products = brainResponse.data.products || [];

        console.log("Brain responded successfully!");

        // Send the final response back to the client
        res.status(200).json({
            reply: aiReply,
            products: products
        });

    } catch (error) {
        console.error("❌ Failed to communicate with the Brain:", error.message);
        res.status(500).json({ error: "The PunkForge AI is currently offline." });
    }
};

