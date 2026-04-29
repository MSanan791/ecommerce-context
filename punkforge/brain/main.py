import re
import os
import ast
import json
from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv

# The new LangGraph imports
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.tools import Tool
from langgraph.prebuilt import create_react_agent

# Local Imports
from services.scraper import fetch_hardware_data

load_dotenv()

app = FastAPI(title="PunkForge Brain", version="1.0")

class ChatRequest(BaseModel):
    query: str
    chat_history: list = []

# 1. Initialize the LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-3.1-flash-lite-preview", 
    temperature=0.2, 
    google_api_key=os.getenv("GEMINI_API_KEY")
)

# 2. Wrap our Scraper into a Tool
hardware_search_tool = Tool(
    name="Hardware_Price_Search",
    func=fetch_hardware_data,
    description="Useful for finding real-time prices, vendors, and links for PC components. Input should be a specific hardware component name (e.g., 'AMD Ryzen 7 7800X3D' or 'RTX 4090')."
)
tools = [hardware_search_tool]

# 1. THE STRICT SYSTEM PROMPT
system_prompt = """
You are the PunkForge AI, an elite PC hardware architect. 
1. Use your hardware_search_tool to find real-world pricing.
2. You must select exactly ONE best component for each necessary category (e.g., CPU, GPU, Motherboard, RAM, Storage, Power Supply, Case). Do NOT just dump search results.
3. You MUST output your final selected architecture as a valid JSON array wrapped in ```json ... ``` markdown blocks at the end of your response.

Each object in the JSON array MUST have exactly these keys:
- "category" (e.g., "CPU", "GPU", "Motherboard", "RAM", "Cooling")
- "name" (The full product name)
- "price" (Numeric value or string, e.g., "459.99")
- "link" (The purchase URL)
- "image" (The image URL from the search. Use an empty string "" if none is available)
- "description" (A short 5-word reason for choosing this specific part)
"""

agent_executor = create_react_agent(
    model=llm, 
    tools=tools, 
    prompt=system_prompt
)

@app.post("/api/v1/agent")
async def process_shopping_query(request: ChatRequest):
    try:
        response = agent_executor.invoke({"messages": [("user", request.query)]})
        
        raw_content = response["messages"][-1].content
        
        if isinstance(raw_content, list):
            ai_reply = " ".join([block.get("text", "") for block in raw_content if isinstance(block, dict) and block.get("type") == "text"])
        else:
            ai_reply = raw_content

        # 🔥 THE FIX: Extract the structured JSON directly from the AI's final answer
        scraped_products = []
        
        # Look for the ```json ... ``` block in the AI's reply
        json_match = re.search(r'```json\n(.*?)\n```', ai_reply, re.DOTALL)
        
        if json_match:
            try:
                # Parse the AI's formatted array
                scraped_products = json.loads(json_match.group(1))
                
                # Remove the JSON block from the text reply so the chat looks clean
                ai_reply = ai_reply.replace(json_match.group(0), "").strip()
            except json.JSONDecodeError as e:
                print(f"⚠️ Failed to parse AI JSON: {e}")

        return {
            "reply": ai_reply,
            "products": scraped_products
        }

    except Exception as e:
        print(f"❌ Agent Error: {e}")
        return {"error": "The AI encountered an issue processing your request."}