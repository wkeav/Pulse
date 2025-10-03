import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const testHelloEndpoint = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/hello');
      setResponse(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setError(`Error: ${err.message}`);
      setResponse('');
    }
    setLoading(false);
  };

  const testEchoEndpoint = async () => {
    if (!message.trim()) {
      setError('Please enter a message to echo');
      return;
    }
    
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('/api/echo', { message });
      setResponse(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setError(`Error: ${err.message}`);
      setResponse('');
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>React Flask App</h1>
      <p>This is a React frontend communicating with a Flask backend.</p>
      
      <div className="card">
        <h2>Test Hello Endpoint</h2>
        <p>Click the button below to test the GET /api/hello endpoint:</p>
        <button 
          className="button" 
          onClick={testHelloEndpoint}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Test Hello'}
        </button>
      </div>

      <div className="card">
        <h2>Test Echo Endpoint</h2>
        <p>Enter a message and click the button to test the POST /api/echo endpoint:</p>
        <input
          type="text"
          className="input"
          placeholder="Enter your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button 
          className="button" 
          onClick={testEchoEndpoint}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Test Echo'}
        </button>
      </div>

      {error && (
        <div className="card">
          <div className="response error">
            {error}
          </div>
        </div>
      )}

      {response && (
        <div className="card">
          <h3>Response:</h3>
          <div className="response success">
            {response}
          </div>
        </div>
      )}

      <div className="card">
        <h2>Instructions</h2>
        <ol>
          <li>Make sure your Flask backend is running on port 5000</li>
          <li>Start the React development server with: <code>npm start</code></li>
          <li>Or run both simultaneously with: <code>npm run dev</code></li>
          <li>The React app will proxy API requests to your Flask backend</li>
        </ol>
      </div>
    </div>
  );
}

export default App;
