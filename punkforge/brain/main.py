from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="PunkForge Brain", version="1.0")

# Define the expected JSON structure from the Node server
class ChatRequest(BaseModel):
    query: str
    chat_history: list = []

# A health check route to ensure the Python server is running
@app.get("/api/health")
async def health_check():
    return {"status": "OK", "message": "🧠 PunkForge Brain is online and listening!"}

# The main AI agent endpoint (Mocked for now)
@app.post("/api/v1/agent")
async def process_shopping_query(request: ChatRequest):
    # TODO: Developer 3 will inject the SerpApi and LLM logic here.
    
    # Returning mock data so you (Lead Dev) can test the frontend/backend bridge
    return {
        "reply": f"I see you are looking for: '{request.query}'. Based on that, the AMD Ryzen 7 7800X3D is the best fit.",
        "products": [
            {
                "name": "AMD Ryzen 7 7800X3D", 
                "price": 349.99, 
                "link": "https://dummy-amazon-link.com/ryzen", 
                "vendor": "Amazon"
            }
        ]
    }