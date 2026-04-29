import axios from 'axios';
import pool from '../config/db.js'; // Your working database connection!


export const generateBuild = async (req, res) => {
    // 1. Grab the matrix parameters from the frontend
    const { useCase, budget, preferences } = req.body;

    if (!useCase || !budget) {
        return res.status(400).json({ error: "System requires Use Case and Budget parameters." });
    }

    try {
        // 2. Format a strict prompt for your Python Microservice
        const prompt = `As an expert PC builder, generate a complete PC build. 
        Target Use Case: ${useCase}. 
        Max Budget: $${budget}. 
        User Constraints: ${preferences || 'None'}. 
        Return the exact components needed.`;

        console.log(`Sending Build Matrix to Brain: "${prompt}"`);

        // 3. Forward to the Python FastAPI microservice
        const brainResponse = await axios.post('http://127.0.0.1:8000/api/v1/agent', {
            query: prompt,
            chat_history: []
        });

        if (brainResponse.data.error) {
            console.error("Brain returned an error:", brainResponse.data.error);
            return res.status(500).json({ error: brainResponse.data.error });
        }

        // 4. Extract products from the Brain
        const rawProducts = brainResponse.data.products || [];

        // 5. Map the Python data to exactly what the React UI expects
        const formattedBuild = rawProducts.map(p => ({
            category: p.category || "Hardware",
            name: p.name || p.title || "Unknown Component",
            price: p.price || 0,
            link: p.link || "#",
            icon: p.icon || "memory",
            image: p.image || p.thumbnail || p.img_url || null // 🔥 NEW: Pass the image!
        }));

        console.log(`Brain successfully compiled ${formattedBuild.length} components.`);

        // 6. Send the compiled payload back to React
        res.status(200).json({
            build: formattedBuild,
            message: brainResponse.data.reply
        });

    } catch (error) {
        console.error("❌ Failed to communicate with the Brain:", error.message);
        res.status(500).json({ error: "The PunkForge AI Core is currently offline." });
    }
};

// server/controllers/aiController.js

export const getTrendingMarket = async (req, res) => {
    const { category } = req.params;

    if (!category) {
        return res.status(400).json({ error: "Category parameter required." });
    }

    try {
        // Force the Brain to use the exact same JSON structure, but just for one category
        const prompt = `As a hardware market analyst, find the current real-world pricing for 4 trending, high-end ${category} components. 
        You MUST output your final answer as a valid JSON array wrapped in \`\`\`json ... \`\`\` blocks.
        Keys required: "category", "name", "price", "link", "image", "description" (short reason why it's trending).`;

        console.log(`📡 Fetching live market data for: ${category}`);

        const brainResponse = await axios.post('http://127.0.0.1:8000/api/v1/agent', {
            query: prompt,
            chat_history: []
        });

        if (brainResponse.data.error) {
            return res.status(500).json({ error: brainResponse.data.error });
        }

        // The Python backend is already extracting the JSON block and putting it in 'products'
        const marketItems = brainResponse.data.products || [];

        res.status(200).json({ items: marketItems });

    } catch (error) {
        console.error("❌ Market Fetch Error:", error.message);
        res.status(500).json({ error: "Failed to sync with live market endpoints." });
    }
};