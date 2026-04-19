from services.scraper import fetch_hardware_data

if __name__ == "__main__":
    print("🧪 Testing SerpApi Scraper...")
    
    # Let's search for a high-end GPU
    results = fetch_hardware_data("RTX 4070 Ti Super")
    
    print(f"\n✅ Found {len(results)} results:\n")
    for item in results:
        print(f"Hardware: {item['name']}")
        print(f"Price: ${item['price']}")
        print(f"Vendor: {item['vendor']}")
        print(f"Link: {item['link']}\n")
        print("-" * 40)