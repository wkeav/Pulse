import React, { useState } from "react";
import { MapContainer, TileLayer, Circle, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import NewsModal from "./NewsModal";

/* sample states */
const US_STATES = [
  { name: "Texas", lat: 31.0, lng: -100.0 },
  { name: "California", lat: 36.5, lng: -119.5 },
  { name: "New York", lat: 43.0, lng: -75.0 },
  { name: "Florida", lat: 28.0, lng: -82.0 },
  { name: "Illinois", lat: 40.0, lng: -89.0 },
  { name: "Pennsylvania", lat: 41.0, lng: -77.0 },
  { name: "Ohio", lat: 40.3, lng: -82.9 },
  { name: "Georgia", lat: 32.5, lng: -83.5 },
  { name: "Washington", lat: 47.3, lng: -120.0 },
  { name: "Colorado", lat: 39.0, lng: -105.5 },
];

/* sample counties from Texas */
const STATE_COUNTIES = {
  Texas: [
    { name: "Dallas", lat: 32.7767, lng: -96.7970 },
    { name: "Houston", lat: 29.7604, lng: -95.3698 },
    { name: "Austin", lat: 30.2672, lng: -97.7431 },
    { name: "San Antonio", lat: 29.4241, lng: -98.4936 },
    { name: "Fort Worth", lat: 32.7555, lng: -97.3308 },
  ],
  California: [
    { name: "Los Angeles", lat: 34.0522, lng: -118.2437 },
    { name: "San Francisco", lat: 37.7749, lng: -122.4194 },
    { name: "San Diego", lat: 32.7157, lng: -117.1611 },
  ],
  NewYork: [
    { name: "New York City", lat: 40.7128, lng: -74.0060 },
    { name: "Buffalo", lat: 42.8864, lng: -78.8784 },
    { name: "Rochester", lat: 43.1566, lng: -77.6088 },
  ],
};

function MapPage() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalArticles, setModalArticles] = useState([]);
  const [selectedState, setSelectedState] = useState(null);

  const fetchNews = (state, county = null) => {
    fetch("http://localhost:3000/api/county-news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state, county }),
    })
      .then((res) => res.json())
      .then((data) => {
        setModalArticles(data.news);
        setModalVisible(true);
      })
      .catch((err) => {
        console.error("Error fetching news:", err);
      });
  };

  return (
    <div style={{ height: "100vh", width: "100%", display: "flex", flexDirection: "column" }}>
      {/* Map Section */}
      <div style={{ flex: "1", minHeight: "60%" }}>
        <MapContainer
          center={[37.8, -96]}
          zoom={4}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          {US_STATES.map((state, idx) => (
            <Circle
              key={idx}
              center={[state.lat, state.lng]}
              radius={50000}
              color="blue"
              fillColor="lightblue"
              fillOpacity={0.5}
              eventHandlers={{
                click: () => {
                  setSelectedState(state.name);
                  fetchNews(state.name);
                },
              }}
            >
              <Tooltip>{state.name}</Tooltip>
            </Circle>
          ))}

          {selectedState &&
            STATE_COUNTIES[selectedState] &&
            STATE_COUNTIES[selectedState].map((county, idx) => (
              <Circle
                key={idx}
                center={[county.lat, county.lng]}
                radius={20000}
                color="green"
                fillColor="lightgreen"
                fillOpacity={0.5}
                eventHandlers={{
                  click: () => fetchNews(selectedState, county.name),
                }}
              >
                <Tooltip>{county.name}</Tooltip>
              </Circle>
            ))}
        </MapContainer>
      </div>

      {/* Chat Section */}
      <div style={{ 
        height: "40%", 
        minHeight: "200px", 
        borderTop: "3px solid #64748b",
        background: "linear-gradient(135deg, #64748b 0%, #475569 100%)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 -4px 12px rgba(100, 116, 139, 0.2)"
      }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          marginBottom: "15px",
          gap: "12px"
        }}>
          <div style={{
            fontSize: "28px",
            filter: "drop-shadow(0 0 3px rgba(0,0,0,0.8))"
          }}>
            🤍
          </div>
          <h3 style={{ 
            margin: "0", 
            color: "#ffffff", 
            fontSize: "20px",
            fontWeight: "600",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
          }}>
            Ask Me About Health Policy and News
          </h3>
        </div>
        
        <div style={{ 
          flex: "1", 
          border: "2px solid #94a3b8", 
          borderRadius: "16px",
          backgroundColor: "white",
          padding: "20px",
          marginBottom: "15px",
          overflowY: "auto",
          boxShadow: "inset 0 2px 8px rgba(100, 116, 139, 0.15)",
          background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)"
        }}>
          {/* Chat messages will go here */}
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            height: "100%",
            color: "#64748b",
            fontStyle: "italic",
            fontSize: "16px"
          }}>
            <span>💭</span>
          </div>
        </div>
        
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <input 
            type="text" 
            placeholder="Ask about health policies, news, or data..."
            style={{
              flex: "1",
              padding: "12px 16px",
              border: "2px solid #94a3b8",
              borderRadius: "25px",
              fontSize: "14px",
              outline: "none",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 4px rgba(100, 116, 139, 0.15)"
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "#64748b";
              e.target.style.boxShadow = "0 4px 12px rgba(100, 116, 139, 0.25)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#94a3b8";
              e.target.style.boxShadow = "0 2px 4px rgba(100, 116, 139, 0.15)";
            }}
          />
          <button style={{
            padding: "12px 20px",
            background: "linear-gradient(135deg, #64748b 0%, #475569 100%)",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(100, 116, 139, 0.3)",
            minWidth: "80px"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 16px rgba(100, 116, 139, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 12px rgba(100, 116, 139, 0.3)";
          }}>
            💌 Send
          </button>
        </div>
      </div>

      <NewsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        articles={modalArticles}
      />
    </div>
  );
}

export default MapPage;
