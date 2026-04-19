import os
import requests
from dotenv import load_dotenv

load_dotenv()

def fetch_hardware_data(search_query: str, max_results: int = 5):
    """
    Fetches live Google Shopping data using SerpApi.
    """
    api_key = os.getenv("SERPAPI_API_KEY")
    
    if not api_key:
        raise ValueError("SerpApi key is missing from environment variables.")

    params = {
        "engine": "google_shopping",
        "q": search_query,
        "api_key": api_key,
        "hl": "en",       # Language
        "gl": "us",       # Country (Set to your target market)
        "direct_link": "true" 
    }

    try:
        print(f"🕵️‍♂️ Scraping live data for: {search_query}...")
        response = requests.get("https://serpapi.com/search", params=params)
        response.raise_for_status()
        data = response.json()
        
        results = []
        shopping_results = data.get("shopping_results", [])
        
        for item in shopping_results[:max_results]:
            # 1. Grab the link using our fallback
            raw_link = item.get("product_link") or item.get("link")
            
            # 2. Fix the space bug by safely replacing spaces with '%20'
            clean_link = raw_link.replace(" ", "%20") if raw_link else None
            
            results.append({
                "name": item.get("title"),
                "price": item.get("extracted_price"), 
                "link": clean_link, # <-- Pass the sanitized link
                "vendor": item.get("source")
            })
            
        return results

    except Exception as e:
        print(f"❌ Scraping failed: {e}")
        return []