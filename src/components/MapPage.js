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
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={[37.8, -96]}
        zoom={5}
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

      <NewsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        articles={modalArticles}
      />
    </div>
  );
}

export default MapPage;
