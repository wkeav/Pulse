import React, { createContext, useContext, useState } from 'react';

// Mock events data
const initialEvents = [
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

const EventsContext = createContext();

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
};

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState(initialEvents);

  const addEvent = (eventData) => {
    const newEvent = {
      id: Date.now(),
      ...eventData
    };
    setEvents(prevEvents => [...prevEvents, newEvent]);
  };

  const updateEvent = (eventId, eventData) => {
    setEvents(prevEvents => 
      prevEvents.map(event => 
        event.id === eventId 
          ? { ...event, ...eventData }
          : event
      )
    );
  };

  const deleteEvent = (eventId) => {
    setEvents(prevEvents => 
      prevEvents.filter(event => event.id !== eventId)
    );
  };

  const value = {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    setEvents
  };

  return (
    <EventsContext.Provider value={value}>
      {children}
    </EventsContext.Provider>
  );
};
