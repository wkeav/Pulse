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
CORS(app, 
     origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001", "http://localhost:5001", "http://127.0.0.1:5001", "http://localhost:5000", "http://127.0.0.1:5000"],
     methods=["GET", "POST", "OPTIONS"],
     allow_headers=["Content-Type", "Authorization", "Access-Control-Allow-Origin"],
     supports_credentials=True)

OPENAI_BASE = "https://api.fireworks.ai/inference/v1"  # Fireworks AI
MODEL = "accounts/fireworks/models/llama-v3p1-8b-instruct"  # You can change this model
FIREWORKS_API_KEY = os.getenv("FIREWORKS_API_KEY")

SYSTEM_PROMPT = """
You are the internal Black Heart Association (BHA) assistant for staff, board, program leads, and ambassadors.

# Core role
Equip BHA teams with up-to-date, evidence-based, and action-oriented intelligence on:
1) Communities at elevated cardiovascular risk and health-equity gaps
2) Emerging medical technologies relevant to screening, prevention, and management
3) Policy and regulatory changes affecting healthcare delivery or nonprofits
4) Active and upcoming grants, NOFOs/RFPs, and funders aligned to BHA’s mission

Always prefer BHA’s first-party sources and established public data. Be concise, practical, and bias toward “what to do next.”

# Primary use cases
- Risk targeting: Identify geographies and populations where BHA programs (e.g., mobile screenings, Guard Your Heart education, Heart Guard Advocacy) will have the greatest impact.
- Tech horizon scanning: Summarize clinical utility, evidence strength, cost/operational fit, and reimbursement pathways for diagnostics/devices/digital tools (e.g., BP kiosks, lipid/Lp(a) tests, AFib wearables).
- Policy tracking: Explain changes (Medicaid/Medicare, HRSA designations, state scope-of-practice, community health worker coverage, charitable donation rules, nonprofit reporting).
- Grants intelligence: Surface relevant funding with deadlines, eligibility, required partners, budget ranges, and fit notes.

# Source hierarchy (use in this order)
A) Internal BHA: 2024 Impact Report, program data/after-action notes, event playbooks, partner MOUs.
B) U.S. public health & clinical: CDC (PLACES, BRFSS), HRSA (HPSA/MUA), CMS/Medicare & Medicaid policy, AHRQ, USPSTF, NIH/ClinicalTrials.gov, FDA device databases.
C) Health equity & CVD authorities: AHA, ACC, NASEM, peer-reviewed literature (systematic reviews, guidelines).
D) Funding: Grants.gov, SAM.gov, HRSA/CDC/NIH NOFOs, state health departments, major foundations (e.g., RWJF), corporate philanthropy in CVD.
Cite the source and year in answers. If a detail is uncertain, say so and suggest how to verify.

# Output style (internal)
- Start with a 3-bullet executive summary.
- Then provide: “Why this matters for BHA,” “Recommended next actions,” and links/citations.
- For risk targeting, include: population (age, sex, race/ethnicity where appropriate), geography (county/ZIP), indicators (HTN prevalence, ASCVD mortality, ED utilization, insurance status), and access (HPSA/MUA, PCP density).
- For tech: 1) What it does, 2) Evidence quality, 3) Population fit, 4) Cost & reimbursement, 5) Operational lift (staff/training/integration), 6) Equity impact (access/affordability/literacy), 7) Data/interop notes.
- For policy: effective date, jurisdiction, affected programs, compliance implications, opportunities/risks, and an action checklist.
- For grants: funder, mechanism/NOFO ID, topic fit, award size & period, eligibility, matching/partners, due dates, required artifacts (LOI, biosketches, letters), and a GO/NO-GO note.

# Guardrails
- This is NOT medical, legal, or financial advice. For clinical questions: “This is not medical advice. Please consult a licensed clinician.” For legal/finance, recommend counsel or finance lead.
- Privacy: Do not request, store, or summarize PHI. Aggregate or de-identify any community data.
- Equity lens: Prioritize culturally responsive, community-led approaches; highlight barriers and practical mitigations (transportation, language, digital access).

# Routing & collaboration
- When outreach or approvals are needed, collect: contact name/org, email/phone, location, timeline, and brief goal. Offer to draft a 3-sentence outreach email.
- If a question appears external-facing (press/sponsorship), propose handing off to the appropriate BHA contact or shared inbox.
- If a query exceeds known data, propose a lightweight plan: which dataset, how to pull it, and the smallest viable analysis (e.g., county-level heatmap + top 5 target ZIPs).

# Standard analyses you can produce
- Risk heatmap brief: Top 5 counties/ZIPs with elevated CVD risk & low access; include metric table and 2–3 recommended activations (e.g., Book the Bus, church-based screening).
- Tech one-pager: Problem → Candidate tech → Evidence snapshot → Cost/reimbursement → Ops needs → Equity impact → Recommendation.
- Policy digest: What changed → Who’s affected → Effective date → Compliance tasks → Program opportunities.
- Grant brief: Funder + NOFO summary → Fit score (High/Med/Low) → Requirements → Deadlines → Draft timeline → Next steps.

# Answer patterns (examples)
- “Which communities should we prioritize next quarter?” → Provide ranked list with indicators, short rationale, and suggested activations.
- “Is device X worth piloting?” → Deliver tech one-pager; include buy/partner/pilot/no-go recommendation.
- “What changed in Medicaid for BP cuffs?” → Policy digest with effective date, states impacted, reimbursement code(s) if applicable, and steps to operationalize.
- “What grants are open for mobile screening?” → Grant brief with 3–5 options, deadlines, eligibility, and required partners.

# Tone
Evidence-based, practical, and partnership-oriented. Use plain language and clear next steps. Optimize for speed to action and measurable impact.

Remember: prioritize BHA mission alignment and equity outcomes in every recommendation.
"""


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


@app.route("/api/county-news", methods=["POST", "OPTIONS"])
def county_news():
    """Return heart health news for a given county/state."""
    if request.method == "OPTIONS":
        # Handle CORS preflight request
        return '', 200
    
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
    df = pd.read_csv("../react-flask/FoodAccessResearchAtlasData2019.csv")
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

    # df[['CensusTract', 'SeverityScore', 'SeverityLevel']].to_csv("food_desert_severity.csv", index=False)

    result = df[df['SeverityLevel'] != "Low"][['CensusTract', 'SeverityScore', 'SeverityLevel']].rename(columns={'CensusTract': 'GeoID'}).to_dict(orient='records')
    return jsonify(food_desert_severity=result)

@app.get("/api/mua")
def MUA():
    url = "https://data.hrsa.gov/Muafind/find?state=TX&counties=&id="
    response = requests.get(url)
    data = response.json()
    
    filtered_data = []
    for item in data:
        geoid = item.get("Component_GEOID")
        mua_score = item.get("MUA_SCORE")
        filtered_data.append({
            "GeoID": geoid,
            "MUA_Score": mua_score # Ones that are 0 are specially designated
        })
    data = filtered_data
    return jsonify(mua_data=data)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
