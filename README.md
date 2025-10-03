# React-Flask App

A full-stack web application with React frontend and Flask backend.

## Project Structure

```
Team-34/
├── react-flask/          # Flask backend
│   └── app.py           # Flask application
├── src/                 # React frontend
│   ├── App.js           # Main React component
│   ├── App.css          # App styles
│   ├── index.js         # React entry point
│   └── index.css        # Global styles
├── public/              # Static files
│   └── index.html       # HTML template
├── package.json         # Node.js dependencies
├── requirements.txt     # Python dependencies
└── README.md           # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Python 3.7+
- pip

### Backend Setup (Flask)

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

The Flask server will run on `http://127.0.0.1:5000`

### Frontend Setup (React)

1. Install Node.js dependencies:
```bash
npm install
```

2. Start the React development server:
```bash
npm start
```

The React app will run on `http://localhost:3000`

### Running Both Together

You can run both the React frontend and Flask backend simultaneously:

```bash
npm run dev
```

This will start both servers concurrently.

## API Endpoints

### GET /api/hello
Returns a simple hello message.

**Response:**
```json
{
  "message": "Hello from Flask!"
}
```

### POST /api/echo
Echoes back the data you send.

**Request Body:**
```json
{
  "message": "Your message here"
}
```

**Response:**
```json
{
  "ok": true,
  "you_sent": {
    "message": "Your message here"
  }
}
```

## Development

- The React app proxies API requests to the Flask backend
- CORS is configured to allow requests from the React development server
- Both servers support hot reloading during development

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure both servers are running and the Flask server allows CORS from `http://localhost:3000`

2. **Port Conflicts**: If port 5000 is in use, you can change it in `react-flask/app.py`

3. **Node Modules**: If you get module errors, try deleting `node_modules` and running `npm install` again

4. **Python Dependencies**: Make sure your virtual environment is activated and all dependencies are installed

### Testing the Connection

1. Start the Flask backend: `cd react-flask && python app.py`
2. Start the React frontend: `npm start`
3. Open `http://localhost:3000` in your browser
4. Click the "Test Hello" button to verify the connection