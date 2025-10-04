import React, { useState, useRef, useEffect } from "react";
import { MapContainer, TileLayer, Circle, Tooltip, GeoJSON} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import NewsModal from "./NewsModal";
import ChatComponent from "./ChatComponent";
import "./MapPage.css";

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
  const [isMobile, setIsMobile] = useState(false);
  const [mapWidth, setMapWidth] = useState(60); // percentage
  const [foodDesertData, setFoodDesertData] = useState(null);
  const [tractData, setTractData] = useState([]);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef(null);

  // Check for mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);


     // Fetch food desert data
    fetch("http://127.0.0.1:5000/api/food-desert")
      .then(async res => await res.json())  
      .then(data => {
        setFoodDesertData(data.food_desert_severity);
      });

     // Fetch food desert data - try both localhost and 127.0.0.1
    const foodDesertUrls = ["http://localhost:5000/api/food-desert", "http://127.0.0.1:5000/api/food-desert", "http://localhost:3000/api/food-desert"];
    
    const fetchFoodDesertData = async () => {
      for (const url of foodDesertUrls) {
        try {
          const response = await fetch(url);
          if (response.ok) {
            const data = await response.json();
            setFoodDesertData(data.food_desert_severity);
            return; // Success, exit the function
          }
        } catch (err) {
          console.log(`Failed to fetch food desert data from ${url}, trying next...`);
        }
      }
      console.error("Error fetching food desert data from both localhost and 127.0.0.1");
    };
    
    fetchFoodDesertData();
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Ensure page is scrolled to top when this component mounts (when navigating to the Map page)
  useEffect(() => {
    // Use both document and window methods to cover different browsers/environments
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    } catch (e) {
      // fallback
      window.scrollTo(0, 0);
    }
  }, []);

  // Handle resize functionality
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing || !containerRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      const newMapWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      
      // Constrain between 30% and 80%
      const constrainedWidth = Math.min(Math.max(newMapWidth, 30), 80);
      setMapWidth(constrainedWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
    };
  }, [isResizing]);

  useEffect(() => {
    if (foodDesertData && Array.isArray(foodDesertData)) {
      // Build a batch query for census tracts based on foodDesert GEOIDs
      const geoids = foodDesertData.map(fd => fd.CensusTract).filter(Boolean);
      const batchSize = 1000;
      const allTractFeatures = [];
      let batchesFetched = 0;
      // Build a lookup for severity by CensusTract
      const severityLookup = {};
      foodDesertData.forEach(fd => {
        severityLookup[fd.CensusTract] = fd.SeverityLevel;
      });

      // Helper to get color based on severity
      const severityColor = (level) => {
        switch (level) {
            case "Moderate": return "#ff9999"; // light red
            case "Elevated": return "#ff4d4d"; // medium red
            case "High": return "#ff1a1a"; // strong red
            case "Very High": return "#b20000"; // dark red
          default: return "#cccccc"; // default gray
        }
      };

      // Override tractData rendering style based on severity
      // This is used in the GeoJSON style prop below
      MapPage.severityColor = severityColor;
      MapPage.severityLookup = severityLookup;
      for (let i = 0; i < geoids.length; i += batchSize) {
        const batchGeoids = geoids.slice(i, i + batchSize);
        const whereClause = `GEOID IN ('${batchGeoids.join("','")}')`;
        const url = `https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Tracts_Blocks/MapServer/10/query?where=${encodeURIComponent(whereClause)}&outFields=*&f=geojson`;

        fetch(url)
          .then(res => res.json())
          .then(data => {
        if (data.features) {
          allTractFeatures.push(...data.features);
        }
        batchesFetched++;
        if (batchesFetched === Math.ceil(geoids.length / batchSize)) {
          setTractData(allTractFeatures);
        }
          })
          .catch(err => console.error("Error fetching census tract data:", err));
      }
    }
  }, [foodDesertData]);

  const fetchNews = async (state, county = null) => {
    const urls = ["http://localhost:3000/api/county-news", "http://127.0.0.1:3000/api/county-news", "http://localhost:3000/api/county-news", "http://localhost:5000/api/county-news", "http://127.0.0.1:5000/api/county-news"];
    
    for (const url of urls) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state, county }),
        });
        
        if (response.ok) {
          const data = await response.json();
          setModalArticles(data.news);
          setModalVisible(true);
          return; // Success, exit the function
        }
      } catch (err) {
        console.log(`Failed to fetch from ${url}, trying next...`);
      }
    }
    
    // If we get here, both URLs failed
    console.error("Error fetching news from both localhost and 127.0.0.1");
  };

  return (
    <div 
      ref={containerRef}
      style={{ 
        height: "100vh", 
        width: "100%", 
        display: "flex", 
        flexDirection: isMobile ? "column" : "row",
        overflow: "hidden"
      }}
    >
      {/* Map Section */}
      <div style={{ 
        width: isMobile ? "100%" : `${mapWidth}%`,
        height: isMobile ? "60%" : "100%",
        position: "relative",
        transition: isResizing ? "none" : "width 0.2s ease"
      }}>
        <MapContainer
          center={[37.8, -96]}
          zoom={4}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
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

          {tractData.map((feature, idx) => (
                <GeoJSON
                  key={idx}
                  data={feature}
                  style={() => {
                  const geoid = feature.properties.GEOID;
                  const severity = MapPage.severityLookup?.[geoid];
                  return {
                    color: "#333",
                    weight: 1,
                    fillColor: MapPage.severityColor?.(severity),
                    fillOpacity: 0.5,
                  };
                  }}
                />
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

      {/* Resize Handle (Desktop only) */}
      {!isMobile && (
        <div
          style={{
            width: "4px",
            height: "90%",
            background: "#64748b",
            cursor: "col-resize",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            transition: "background 0.2s ease"
          }}
          onMouseDown={() => setIsResizing(true)}
          onMouseEnter={(e) => {
            e.target.style.background = "#475569";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "#64748b";
          }}
        >
          <div style={{
            width: "2px",
            height: "40px",
            background: "rgba(255,255,255,0.5)",
            borderRadius: "1px"
          }} />
        </div>
      )}

      {/* Chat Section */}
      <div style={{ 
        width: isMobile ? "100%" : `${100 - mapWidth}%`,
        height: isMobile ? "40%" : "100%",
        borderTop: isMobile ? "3px solid #64748b" : "none",
        borderLeft: !isMobile ? "3px solid #64748b" : "none",
        background: "linear-gradient(135deg, #64748b 0%, #475569 100%)",
        padding: "20px",
        paddingTop: "25px",
        display: "flex",
        flexDirection: "column",
        boxShadow: isMobile ? "0 -4px 12px rgba(100, 116, 139, 0.2)" : "-4px 0 12px rgba(100, 116, 139, 0.2)",
        transition: isResizing ? "none" : "width 0.2s ease",
        boxSizing: "border-box"
      }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          marginBottom: "15px",
          gap: "12px"
        }}>
          <div style={{
            fontSize: "28px",
            animation: "heartbeat 1.5s ease-in-out infinite",
            filter: "drop-shadow(0 0 3px rgba(0,0,0,0.8))"
          }}>
            🤍
          </div>
          <h3 style={{ 
            margin: "0", 
            color: "#ffffff", 
            fontSize: isMobile ? "18px" : "20px",
            fontWeight: "600",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
            lineHeight: "1.2"
          }}>
            Ask me about the news
          </h3>
        </div>
        
        <div style={{ 
          flex: "1", 
          border: "2px solid #94a3b8", 
          borderRadius: "16px",
          backgroundColor: "white",
          padding: "0",
          marginBottom: "15px",
          overflowY: "auto",
          boxShadow: "inset 0 2px 8px rgba(100, 116, 139, 0.15)",
          background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)"
        }}>
          <ChatComponent />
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
