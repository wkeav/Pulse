from flask import Flask, jsonify, request, Response
from flask_cors import CORS
import requests
import os
import httpx
import json
import numpy as np
import pandas as pd
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
# Allow CORS for all routes during development
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001"])

OPENAI_BASE = "https://api.fireworks.ai/inference/v1"  # Fireworks AI
MODEL = "accounts/fireworks/models/llama-v3p1-8b-instruct"  # You can change this model
FIREWORKS_API_KEY = os.getenv("FIREWORKS_API_KEY")

SYSTEM_PROMPT = (
    "You are a helpful assistant that answers questions about health policy, "
    "medical research, and funding opportunities. Provide accurate and helpful "
    "information based on your training data. This is not medical advice; "
    "always consult healthcare professionals for medical decisions."
)

@app.post("/api/chat")
def chat():
    """Simple chat endpoint without RAG."""
    try:
        data = request.get_json()
        query = data.get("query", "")
        
        if not query.strip():
            return jsonify(error="Query cannot be empty"), 400
        
        # Simple messages without context
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": query}
        ]
        
        # Call Fireworks AI
        try:
            import os
            api_key = os.getenv("FIREWORKS_API_KEY")
            if not api_key or api_key == "your_api_key_here":
                return jsonify(error="FIREWORKS_API_KEY not set or still using placeholder. Please set your actual API key in the .env file."), 503
            
            headers = {
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json"
            }
            
            with httpx.Client(base_url=OPENAI_BASE, timeout=60, headers=headers) as client:
                response = client.post(
                    "/chat/completions",
                    json={
                        "model": MODEL,
                        "messages": messages,
                        "temperature": 0.2,
                        "stream": True
                    }
                )
                response.raise_for_status()
                
                def generate():
                    for chunk in response.iter_text():
                        yield chunk
                
                return Response(generate(), mimetype="text/event-stream")
                
        except httpx.ConnectError:
            return jsonify(error="Fireworks AI API not available. Please check your internet connection and API key."), 503
        except Exception as e:
            return jsonify(error=f"LLM request failed: {str(e)}"), 500
            
    except Exception as e:
        return jsonify(error=f"Chat request failed: {str(e)}"), 500

@app.get("/api/status")
def status():
    """Check system status."""
    import os
    api_key = os.getenv("FIREWORKS_API_KEY")
    
    if not api_key or api_key == "your_api_key_here":
        fireworks_status = "api_key_missing"
        message = "FIREWORKS_API_KEY not set or still using placeholder"
    else:
        try:
            # Check if Fireworks API is accessible
            headers = {"Authorization": f"Bearer {api_key}"}
            with httpx.Client(timeout=5, headers=headers) as client:
                response = client.get(f"{OPENAI_BASE}/models")
                fireworks_status = "running" if response.status_code == 200 else "error"
                message = "RAG system with Fireworks AI status"
        except Exception as e:
            fireworks_status = "not_accessible"
            message = f"Cannot reach Fireworks AI API: {str(e)}"
    
    return jsonify({
        "fireworks_api": fireworks_status,
        "model": MODEL,
        "message": message
    })

@app.get("/api/hello")
def hello():
    return jsonify(message="Hello from Flask!")

@app.post("/api/echo")
def echo():
    data = request.get_json()
    return jsonify(ok=True, you_sent=data)

BASE_URL = "https://newsapi.org/v2/everything"

def get_health_news(state, county=None):
    """Fetch heart health news filtered by state/county keywords."""

    query = "(\"heart health\" OR \"cardiovascular health\" OR cholesterol) AND (health OR healthcare OR medical OR wellness OR hospital OR clinic)"
    query += " AND (policy OR regulation OR law OR guideline OR program OR initiative OR insurance OR medicare OR medicaid OR coverage)"

    if county:
        query += f" AND {county} {state}"
    else:
        query += f" AND {state}"

    # Check if NewsAPI key is available
    api_key = os.getenv("NEWSAPI_KEY")
    if not api_key or api_key == "your_newsapi_key_here":
        print("NEWSAPI_KEY not configured. Returning empty results.")
        return []

    params = {
        "q": query,
        "language": "en",
        "sortBy": "publishedAt",
        "pageSize": 100,
        "apiKey": api_key
    }

    try:
        response = requests.get(BASE_URL, params=params, timeout=10)
        data = response.json()

        if response.status_code != 200:
            print(f"Error from NewsAPI: {response.status_code} - {data}")
            return []
        
        MUST_KEYWORDS = ["heart", "cardiac", "health", "cardiology", "cardiovascular", 
                         "medicare", "medicaid", "medical", "insurance", "policy", "regulation"]

        def relevant(text):
            text = text.lower()
            return any(word in text for word in MUST_KEYWORDS)

        articles = []
        for article in data.get("articles", []):
            text = (article.get("title") or "") + " " + (article.get("description") or "")
            if county and county.lower() not in text.lower():
                continue
            if not relevant(text):
                continue
            articles.append({
                "title": article["title"],
                "url": article["url"],
                "publishedAt": article["publishedAt"],
                "source": {"name": article["source"]["name"]}
            })
        
        if county and not articles:
            return get_health_news(state, county=None)

        return articles
    
    except Exception as e:
        print(f"Error fetching news: {e}")
        return []


@app.post("/api/county-news")
def county_news():
    """Return heart health news for a given county/state."""
    data = request.get_json()
    state = data.get("state")
    county = data.get("county")

    news = get_health_news(state, county)
    return jsonify({
        "state": state,
        "county": county,
        "news": news
    })
    
@app.get("/api/food-desert")
def food_desert():
    df = pd.read_csv("FoodAccessResearchAtlasData2019.csv")
    def access_points(row):
        points = 0
        if row['LILATracts_halfAnd10'] == 1:
            points += 1
        if row['LILATracts_1And10'] == 1:
            points += 2
        if row['LILATracts_1And20'] == 1:
            points += 3
        return points

    df['AccessPoints'] = df.apply(access_points, axis=1)
    df['LowIncomeMultiplier'] = df['LowIncomeTracts']
    df['AccessScore'] = df['AccessPoints'] * df['LowIncomeMultiplier']
    df['AccessScore'] += df['HUNVFlag']
    df['SeverityScoreRaw'] = df['AccessScore'] * (1 + df['PovertyRate'])
    min_score = df['SeverityScoreRaw'].min()
    max_score = df['SeverityScoreRaw'].max()
    df['SeverityScore'] = (df['SeverityScoreRaw'] - min_score) / (max_score - min_score)
    def severity_level(score):
        if score < 0.2:
            return "Low"
        elif score < 0.4:
            return "Moderate"
        elif score < 0.6:
            return "Elevated"
        elif score < 0.8:
            return "High"
        else:
            return "Very High"

    df['SeverityLevel'] = df['SeverityScore'].apply(severity_level)
    df['SeverityScore'] = df['SeverityScore'].replace([np.nan, np.inf, -np.inf], 0)

    df[['CensusTract', 'SeverityScore', 'SeverityLevel']].to_csv("food_desert_severity.csv", index=False)

    result = df[df['SeverityLevel'] != "Low"][['CensusTract', 'SeverityScore', 'SeverityLevel']].to_dict(orient='records')
    return jsonify(food_desert_severity=result)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
