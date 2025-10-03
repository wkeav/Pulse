from flask import Flask, jsonify, request
from flask_cors import CORS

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

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
