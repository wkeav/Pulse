import React, { useState, useEffect } from 'react';
import { getCurrentMonthMetrics } from './CalendarPage';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './LandingPage.css';

// Mock events data (same as in CalendarPage)
const mockEvents = [
  { 
    id: 1,
    date: '2025-01-15', 
    employee: 'marcus', 
    title: 'Community Outreach Meeting', 
    time: '9:00 AM',
    bus: 'Bus A',
    location: 'Downtown Community Center',
    screenings: '3'
  },
  { 
    id: 2,
    date: '2025-01-15', 
    employee: 'sophia', 
    title: 'Fundraising Event Setup', 
    time: '2:00 PM',
    bus: 'Bus B',
    location: 'City Park Pavilion',
    screenings: '2'
  },
  { 
    id: 3,
    date: '2025-01-16', 
    employee: 'david', 
    title: 'Volunteer Training Session', 
    time: '10:00 AM',
    bus: 'Bus A',
    location: 'Black Heart Association HQ',
    screenings: '1'
  },
  { 
    id: 4,
    date: '2025-01-16', 
    employee: 'elena', 
    title: 'Food Distribution', 
    time: '3:00 PM',
    bus: 'Bus B',
    location: 'Westside Food Bank',
    screenings: '4'
  },
  { 
    id: 5,
    date: '2025-01-17', 
    employee: 'james', 
    title: 'Board Meeting', 
    time: '11:00 AM',
    bus: 'No Bus',
    location: 'Black Heart Association HQ',
    screenings: '1'
  },
  { 
    id: 6,
    date: '2025-01-18', 
    employee: 'luna', 
    title: 'Youth Program Workshop', 
    time: '1:00 PM',
    bus: 'Bus A',
    location: 'Eastside Community Center',
    screenings: '2'
  },
  { 
    id: 7,
    date: '2025-01-18', 
    employee: 'marcus', 
    title: 'Emergency Response Training', 
    time: '4:00 PM',
    bus: 'Bus B',
    location: 'Fire Station #3',
    screenings: '3'
  },
  { 
    id: 8,
    date: '2025-01-20', 
    employee: 'sophia', 
    title: 'Donor Appreciation Event', 
    time: '9:30 AM',
    bus: 'Bus A',
    location: 'Grand Hotel Ballroom',
    screenings: '1'
  },
  { 
    id: 9,
    date: '2025-01-21', 
    employee: 'david', 
    title: 'Homeless Shelter Visit', 
    time: '2:30 PM',
    bus: 'Bus B',
    location: 'Hope Shelter',
    screenings: '2'
  },
  { 
    id: 10,
    date: '2025-01-22', 
    employee: 'elena', 
    title: 'Senior Care Program', 
    time: '10:30 AM',
    bus: 'Bus A',
    location: 'Golden Years Retirement Home',
    screenings: '3'
  },
  { 
    id: 11,
    date: '2025-01-23', 
    employee: 'james', 
    title: 'Medical Mission Planning', 
    time: '3:30 PM',
    bus: 'No Bus',
    location: 'Black Heart Association HQ',
    screenings: '1'
  },
  { 
    id: 12,
    date: '2025-01-24', 
    employee: 'luna', 
    title: 'Community Health Fair', 
    time: '11:30 AM',
    bus: 'Bus B',
    location: 'Central Plaza',
    screenings: '5'
  },
  // October 2025 Events
  { 
    id: 13,
    date: '2025-10-03', 
    employee: 'marcus', 
    title: 'Family Reunion', 
    time: '2:00 PM',
    bus: 'Bus A',
    location: 'Houston',
    screenings: '8'
  },
  { 
    id: 14,
    date: '2025-10-15', 
    employee: 'sophia', 
    title: 'Church Health Fair', 
    time: '9:30 AM',
    bus: 'Bus B',
    location: 'Arlington',
    screenings: '12'
  },
  { 
    id: 15,
    date: '2025-10-22', 
    employee: 'david', 
    title: 'Community Festival', 
    time: '4:30 PM',
    bus: 'Bus A',
    location: 'Sugar Land',
    screenings: '15'
  },
  { 
    id: 16,
    date: '2025-10-28', 
    employee: 'elena', 
    title: 'Corporate Event', 
    time: '11:45 AM',
    bus: 'Bus B',
    location: 'Dallas',
    screenings: '20'
  },
];

function LandingPage() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    const currentMetrics = getCurrentMonthMetrics(mockEvents);
    setMetrics(currentMetrics);
  }, []);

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
