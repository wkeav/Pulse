import React, { useState } from "react";
import { MapContainer, TileLayer, Circle, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import NewsModal from "./NewsModal";

const US_STATES = [
  { name: "Texas", lat: 31.0, lng: -100.0 },
  { name: "California", lat: 36.5, lng: -119.5 },
  { name: "New York", lat: 43.0, lng: -75.0 },
  // add more states here
];

function MapPage() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalArticles, setModalArticles] = useState([]);

  const fetchNews = (state) => {
    fetch("http://localhost:3000/api/county-news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state })
    })
      .then((res) => res.json())
      .then((data) => {
        setModalArticles(data.news);
        setModalVisible(true);
      });
  };

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer center={[37.8, -96]} zoom={4} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {US_STATES.map((state, idx) => (
          <Circle
            key={idx}
            center={[state.lat, state.lng]}
            radius={30000} // in meters, adjust for zoom
            color="blue"
            fillColor="lightblue"
            fillOpacity={0.5}
            eventHandlers={{
              click: () => fetchNews(state.name),
            }}
          >
            <Tooltip>{state.name}</Tooltip>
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
