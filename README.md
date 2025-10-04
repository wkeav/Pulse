# Scheduling and Health Policy Research Tool for Black Heart Association

A comprehensive full-stack web application that combines scheduling, interactive mapping, health news aggregation, and AI-powered chat assistance for health policy research and funding opportunities.

## 🌟 Features

- **Filtered Calendars**: See calendars for each bus and the combined BHA schedule. 
- **Interactive Map**: Click on states and counties to view location-specific health news
- **AI Chat Assistant**: Ask questions about health policy, research, and funding opportunities
- **News Integration**: Real-time health news from NewsAPI with location-based filtering
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🏗️ Project Structure

```
Team-34/
├── react-flask/                    # Flask backend
│   ├── app.py                     # Main Flask application
│   ├── embeddings.py              # Text embedding utilities
│   ├── ingest.py                  # Data ingestion functions
│   ├── retrieval.py               # RAG retrieval system
│   ├── store_faiss.py             # Vector store implementation
│   └── .env                       # Environment variables (create this)
├── src/                           # React frontend
│   ├── components/
│   │   ├── App.js                 # Main React component with routing
│   │   ├── Navbar.js              # Navigation component
│   │   ├── LandingPage.js         # Landing page
│   │   ├── CalendarPage.js        # Calendar/events page
│   │   ├── MapPage.js             # Interactive map with chat
│   │   ├── MapPage.css            # Map page styles
│   │   ├── NewsModal.js           # News articles modal
│   │   ├── NewsModal.css          # News modal styles
│   │   ├── ChatComponent.js       # AI chat component
│   │   ├── Navbar.css             # Navigation styles
│   │   └── LandingPage.css        # Landing page styles
│   ├── App.css                    # Main app styles
│   ├── index.js                   # React entry point
│   └── index.css                  # Global styles
├── public/                        # Static files
│   └── index.html                 # HTML template
├── package.json                   # Node.js dependencies
├── requirements.txt               # Python dependencies
├── venv/                          # Python virtual environment
└── README.md                     # This file
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14 or higher)
- **Python 3.7+** (Python 3.13 recommended)
- **pip** (Python package installer)
- **Git** (for cloning the repository)

### 1. Clone and Setup

```bash
git clone <repository-url>
cd Team-34
```

### 2. API Keys Setup

Before running the application, you need to obtain API keys:

#### NewsAPI Key
1. Go to [NewsAPI.org](https://newsapi.org/)
2. Sign up for a free account
3. Get your API key from the dashboard

#### Fireworks AI Key
1. Go to [Fireworks.ai](https://fireworks.ai/)
2. Sign up for an account
3. Navigate to the API keys section
4. Generate a new API key

#### Environment Configuration
Create a `.env` file in the `react-flask/` directory:

```bash
cd react-flask
touch .env
```

Add your API keys to the `.env` file:

```env
NEWSAPI_KEY=your_newsapi_key_here
FIREWORKS_API_KEY=your_fireworks_api_key_here
```

**⚠️ Important**: Replace `your_newsapi_key_here` and `your_fireworks_api_key_here` with your actual API keys.

### 3. Backend Setup (Flask)

1. Create and activate a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Run the Flask backend:
```bash
cd react-flask
python app.py
```

### 4. Frontend Setup (React)

1. Install Node.js dependencies:
```bash
npm install
```

2. Start the React development server:
```bash
npm start
```

### 5. Running Both Together

You can run both the React frontend and Flask backend simultaneously:

```bash
npm run dev
```

This will start both servers concurrently using the `concurrently` package.

## 📚 Dependencies

### Python Dependencies (requirements.txt)
```
Flask==3.1.2
flask-cors==6.0.1
python-dotenv
requests>=2.25.0
httpx
```

### Node.js Dependencies (package.json)
```json
{
  "dependencies": {
    "axios": "^1.6.0",
    "leaflet": "^1.9.4",
    "react": "^18.3.1",
    "react-dom": "^18.2.0",
    "react-leaflet": "^4.2.1",
    "react-router-dom": "^7.9.3",
    "react-markdown": "^10.1.0",
    "recharts": "^3.2.1"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

## 🔌 API Endpoints

### Health Check Endpoints

#### GET /api/hello
Returns a simple hello message for testing connectivity.

**Response:**
```json
{
  "message": "Hello from Flask!"
}
```

### News Endpoints

#### POST /api/county-news
Fetches health-related news for a specific state and county.

**Request Body:**
```json
{
  "state": "Texas",
  "county": "Dallas"
}
```

**Response:**
```json
{
  "state": "Texas",
  "county": "Dallas",
  "news": [
    {
      "title": "Article Title",
      "url": "https://example.com/article",
      "publishedAt": "2024-01-01T00:00:00Z",
      "source": {
        "name": "News Source"
      }
    }
  ]
}
```

### AI Chat Endpoints

#### POST /api/chat
Streams AI responses for health policy and research questions.

**Request Body:**
```json
{
  "query": "What are the latest heart disease policy developments?"
}
```

**Response:** Server-Sent Events (SSE) stream with AI-generated content.

## 🎯 How to Use

### 1. Interactive Map
- Click on **state circles** (blue) to view state-level health news
- Click on **county circles** (green) to view county-specific health news
- News articles will open in a modal with clickable links

### 2. AI Chat Assistant
- Located on the right side of the map (desktop) or below the map (mobile)
- Ask questions about:
  - Health policy developments
  - Medical research findings
  - Funding opportunities
  - Grant application processes
- Responses stream in real-time with proper markdown formatting

### 3. Navigation
- Use the navigation bar to switch between pages:
  - **Home**: Landing page with project overview
  - **Calendar**: Events and scheduling (placeholder)
  - **Map**: Interactive map with chat (main feature)

## 🔧 Development

### Project Architecture
- **Frontend**: React with React Router for navigation
- **Backend**: Flask with CORS enabled for cross-origin requests
- **AI**: Fireworks AI for language model inference
- **News**: NewsAPI for real-time health news
- **Maps**: Leaflet.js for interactive mapping
- **Styling**: CSS with responsive design and animations

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Authors
- **Astra** - [wkeav](https://github.com/wkeav)
- **Andre** - [drewoodward](https://github.com/drewoodward)
- **Abigail** - [abigailzheng](https://github.com/abigailzheng)
- **Mary** - [panda41983](https://github.com/panda41983)
- **Shannon** - [shannon-jliu](https://github.com/shannon-jliu)
  

---
Created by Team 34 - Code For Good 2025
