import React, { useState, useEffect } from 'react';
import { getCurrentMonthMetrics } from './CalendarPage';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useEvents } from '../context/EventsContext';
import './LandingPage.css';

function LandingPage() {
  const { events } = useEvents();
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    const currentMetrics = getCurrentMonthMetrics(events);
    setMetrics(currentMetrics);
  }, [events]);

  // Prepare data for the chart
  const getChartData = () => {
    if (!metrics) return [];
    
    return [
      { name: 'Screenings', value: metrics.totalScreenings, color: '#ffffff' },
      { name: 'Cities', value: metrics.citiesVisited, color: '#e0e0e0' }
    ];
  };

  const chartData = getChartData();
  return (
    <div className="landing-page">
      {/* Main Header - Outside of mission card */}
      <div className="header-section">
        <h1 className="main-title">Pulse</h1>
        <p className="subtitle">Your Centralized Hub for Impact Metrics, Scheduling, and Research</p>
      </div>
      
      <div className="content-section">
        <div className="main-content">
          <div className="mission-card">
            <h2>📊 MONTHLY IMPACT</h2>
            {metrics && (
              <div className="metrics-display">
                <div className="metrics-summary">
                  <div className="metric-item">
                    <div className="metric-number">{metrics.totalScreenings}</div>
                    <div className="metric-label">Screenings</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-number">{metrics.citiesVisited}</div>
                    <div className="metric-label">Cities</div>
                  </div>
                </div>
                
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                      <XAxis 
                        dataKey="name" 
                        tick={{ fill: '#ffffff', fontSize: 12 }}
                        axisLine={{ stroke: '#ffffff' }}
                      />
                      <YAxis 
                        tick={{ fill: '#ffffff', fontSize: 12 }}
                        axisLine={{ stroke: '#ffffff' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#333', 
                          border: '1px solid #555',
                          color: '#ffffff'
                        }}
                      />
                      <Bar dataKey="value" fill="#ffffff" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="month-info">
                  <p>{metrics.monthName} {metrics.year} Impact Summary</p>
                </div>
              </div>
            )}
          </div>
          
          {/* Key Metrics Bubbles */}
          <div className="key-metrics-section">
            <div className="metric-bubble">
              <div className="bubble-number">20,000</div>
              <div className="bubble-label">SCREENINGS</div>
            </div>
            <div className="metric-bubble">
              <div className="bubble-number">50+</div>
              <div className="bubble-label">CITIES SERVED</div>
            </div>
            <div className="metric-bubble">
              <div className="bubble-number">300</div>
              <div className="bubble-label">COMMUNITIES</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
