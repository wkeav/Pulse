from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
import os

app = Flask(__name__)
# Allow CORS for all routes during development
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])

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

    query = "heart AND (health OR healthcare OR medical OR patient OR wellness OR public health OR hospital OR clinic)"
    query += " AND (policy OR regulation OR law OR guideline OR program OR initiative OR insurance OR medicare OR medicaid OR coverage)"

    if county:
        query += f" AND {county} {state}"
    else:
        query += f" AND {state}"

    params = {
        "q": query,
        "language": "en",
        "sortBy": "publishedAt",
        "pageSize": 100,
        "apiKey": os.getenv("NEWSAPI_KEY")
    }

    response = requests.get(BASE_URL, params=params)
    data = response.json()

    if response.status_code != 200:
        print("Error from NewsAPI:", data)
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
            "source": article["source"]["name"]
        })
    
    if county and not articles:
        return get_health_news(state, county=None)

    return articles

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


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
