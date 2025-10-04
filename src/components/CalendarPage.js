import React, { useState } from 'react';
import './CalendarPage.css';

// Simple UI Components using CSS custom properties
const Button = ({ children, onClick, variant = 'default', size = 'default', className = '', ...props }) => {
  const baseStyles = {
    padding: size === 'sm' ? '0.5rem 1rem' : '0.75rem 1.5rem',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    cursor: 'pointer',
    fontSize: 'var(--font-size)',
    fontWeight: 'var(--font-weight-medium)',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem'
  };


  const variantStyles = {
    default: {
      backgroundColor: 'var(--primary)',
      color: 'var(--primary-foreground)',
      borderColor: 'var(--primary)'
    },
    outline: {
      backgroundColor: 'transparent',
      color: 'var(--foreground)',
      borderColor: 'var(--border)'
    }
  };

  const styles = {
    ...baseStyles,
    ...variantStyles[variant],
    ...props.style
  };

  return (
    <button
      onClick={onClick}
      style={styles}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

// Dropdown/select menu 
const Select = ({ children, value, onValueChange, ...props }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {React.Children.map(children, child => {
        if (child.type === SelectTrigger) {
          return React.cloneElement(child, { 
            onClick: handleToggle,
            isOpen 
          });
        }
        if (child.type === SelectContent) {
          return isOpen ? React.cloneElement(child, { 
            onClose: handleClose,
            onValueChange,
            value 
          }) : null;
        }
        return child;
      })}
    </div>
  );
};

// Open/close the dropdown of buses 
const SelectTrigger = ({ children, className = '', isOpen, ...props }) => {
  const styles = {
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--card)',
    color: 'var(--card-foreground)',
    fontSize: 'var(--font-size)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: '200px'
  };

  return (
    <div style={styles} className={className} {...props}>
      {children}
      <span style={{ 
        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.2s ease'
      }}>
        ▼
      </span>
    </div>
  );
};

const SelectValue = ({ placeholder, value, buses, ...props }) => {
  const selectedBus = buses?.find(bus => bus.id === value);
  return (
    <span {...props}>
      {selectedBus ? selectedBus.name : placeholder}
    </span>
  );
};

const SelectContent = ({ children, onClose, onValueChange, value, ...props }) => {
  const styles = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    zIndex: 50,
    marginTop: '0.25rem',
    maxHeight: '200px',
    overflowY: 'auto'
  };

  return (
    <div style={styles} {...props}>
      {React.Children.map(children, child => {
        if (child.type === SelectItem) {
          return React.cloneElement(child, { 
            onSelect: onValueChange,
            isSelected: child.props.value === value,
            onClose 
          });
        }
        return child;
      })}
    </div>
  );
};

const SelectItem = ({ children, value, onSelect, isSelected, onClose, ...props }) => {
  const styles = {
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    fontSize: 'var(--font-size)',
    color: 'var(--foreground)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: isSelected ? 'var(--accent)' : 'transparent',
    transition: 'background-color 0.2s ease'
  };

  const handleClick = () => {
    onSelect(value);
    onClose();
  };

  return (
    <div 
      style={styles} 
      onClick={handleClick}
      onMouseEnter={(e) => {
        if (!isSelected) {
          e.target.style.backgroundColor = 'var(--muted)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isSelected) {
          e.target.style.backgroundColor = 'transparent';
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
};

const Badge = ({ children, variant = 'default', className = '', ...props }) => {
  const baseStyles = {
    padding: '0.25rem 0.5rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.75rem',
    fontWeight: 'var(--font-weight-medium)',
    display: 'inline-flex',
    alignItems: 'center'
  };

  const variantStyles = {
    default: {
      backgroundColor: 'var(--primary)',
      color: 'var(--primary-foreground)'
    },
    secondary: {
      backgroundColor: 'var(--secondary)',
      color: 'var(--secondary-foreground)'
    }
  };

  const styles = {
    ...baseStyles,
    ...variantStyles[variant],
    ...props.style
  };

  return (
    <span style={styles} className={className} {...props}>
      {children}
    </span>
  );
};

// Simple icon components
const ChevronLeft = ({ className = '', ...props }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} {...props}>
    <polyline points="15,18 9,12 15,6"></polyline>
  </svg>
);

const ChevronRight = ({ className = '', ...props }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} {...props}>
    <polyline points="9,18 15,12 9,6"></polyline>
  </svg>
);

const Users = ({ className = '', ...props }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const Sun = ({ className = '', ...props }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} {...props}>
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
);

const Moon = ({ className = '', ...props }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} {...props}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
);

// Mock employee data with colors
const employees = [
  { id: 'all', name: 'All Employees', color: '' },
  { id: 'marcus', name: 'Marcus Chen', color: 'bg-blue-500' },
  { id: 'sophia', name: 'Sophia Rodriguez', color: 'bg-green-500' },
  { id: 'david', name: 'David Thompson', color: 'bg-purple-500' },
  { id: 'elena', name: 'Elena Petrov', color: 'bg-orange-500' },
  { id: 'james', name: 'James Wilson', color: 'bg-red-500' },
  { id: 'luna', name: 'Luna Martinez', color: 'bg-pink-500' },
];

// Mock bus data with colors
const buses = [
  { id: 'all', name: 'All Buses', color: '' },
  { id: 'Bus A', name: 'Bus A', color: 'bg-blue-500' },
  { id: 'Bus B', name: 'Bus B', color: 'bg-green-500' },
  { id: 'No Bus', name: 'No Bus', color: 'bg-gray-500' },
];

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

// Utility functions for monthly impact calculations
export const calculateMonthlyScreenings = (events, year, month) => {
  const monthStr = String(month + 1).padStart(2, '0');
  const yearMonth = `${year}-${monthStr}`;
  
  return events
    .filter(event => event.date.startsWith(yearMonth))
    .reduce((total, event) => total + parseInt(event.screenings || 0), 0);
};

export const calculateMonthlyCities = (events, year, month) => {
  const monthStr = String(month + 1).padStart(2, '0');
  const yearMonth = `${year}-${monthStr}`;
  
  const cities = events
    .filter(event => event.date.startsWith(yearMonth))
    .map(event => event.location)
    .filter(city => city && city.trim() !== '');
  
  return [...new Set(cities)].length;
};

export const getCurrentMonthMetrics = (events) => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  return {
    totalScreenings: calculateMonthlyScreenings(events, currentYear, currentMonth),
    citiesVisited: calculateMonthlyCities(events, currentYear, currentMonth),
    year: currentYear,
    month: currentMonth,
    monthName: now.toLocaleString('default', { month: 'long' })
  };
};

// Main function of calendar 

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date()); // Current date
  const [selectedBus, setSelectedBus] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hoveredDay, setHoveredDay] = useState(null);

  const [events, setEvents] = useState(mockEvents);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Calculate current month metrics (for testing - can be removed later)
  const currentMetrics = getCurrentMonthMetrics(events);
  console.log('Current Month Metrics:', currentMetrics);



  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark');
    console.log('Theme toggled to:', newDarkMode ? 'dark' : 'light');
    console.log('Document classes:', document.documentElement.className);
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (year, month, day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getEventsForDate = (dateStr) => {
    return events.filter(event => {
      if (selectedBus === 'all') {
        return event.date === dateStr;
      }
      return event.date === dateStr && event.bus === selectedBus;
    });
  };

  const getBusColor = (busId) => {
    const bus = buses.find(b => b.id === busId);
    return bus?.color || 'bg-gray-500';
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Event management functions
  const handleDateClick = (dateStr) => {
    setSelectedDate(dateStr);
    setSelectedEvent(null);
    setIsEditing(false);
    setShowEventModal(true);
  };

  const handleEventClick = (event, e) => {
    e.stopPropagation(); // Prevent date click
    setSelectedEvent(event);
    setSelectedDate(event.date);
    setIsEditing(true);
    setShowEventModal(true);
  };

  const handleSaveEvent = (eventData) => {
    if (isEditing && selectedEvent) {
      // Update existing event
      setEvents(prevEvents => 
        prevEvents.map(event => 
          event.id === selectedEvent.id 
            ? { ...event, ...eventData }
            : event
        )
      );
    } else {
      // Create new event
      const newEvent = {
        id: Date.now(), // Simple ID generation
        ...eventData,
        date: selectedDate
      };
      setEvents(prevEvents => [...prevEvents, newEvent]);
    }
    setShowEventModal(false);
    setSelectedEvent(null);
    setSelectedDate(null);
  };

  const handleDeleteEvent = () => {
    if (selectedEvent) {
      setEvents(prevEvents => 
        prevEvents.filter(event => event.id !== selectedEvent.id)
      );
      setShowEventModal(false);
      setSelectedEvent(null);
      setSelectedDate(null);
    }
  };

  const handleCloseModal = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setShowEventModal(false);
    setSelectedEvent(null);
    setSelectedDate(null);
    setIsEditing(false);
  };


  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const containerStyles = {
    minHeight: '100vh',
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    transition: 'background-color 0.3s ease, color 0.3s ease'
  };

  const headerStyles = {
    padding: '1.5rem',
    borderBottom: '1px solid var(--border)',
    backgroundColor: 'var(--card)',
    transition: 'background-color 0.3s ease, border-color 0.3s ease'
  };

  const flexBetweenStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const flexCenterStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  };

  const titleStyles = {
    fontSize: '1.5rem',
    fontWeight: 'var(--font-weight-medium)',
    color: 'var(--foreground)',
    margin: 0
  };

  const subtitleStyles = {
    color: 'var(--muted-foreground)',
    margin: '0.25rem 0 0 0'
  };

  // Event Modal Component
  const EventModal = () => {
    const [formData, setFormData] = useState({
      title: selectedEvent?.title || '',
      employee: selectedEvent?.employee || 'marcus',
      time: selectedEvent?.time || '9:00 AM',
      bus: selectedEvent?.bus || 'Bus A',
      location: selectedEvent?.location || '',
      screenings: selectedEvent?.screenings || ''
    });


    // Add escape key handler
    React.useEffect(() => {
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          handleCloseModal();
        }
      };
      
      if (showEventModal) {
        document.addEventListener('keydown', handleEscape);
        return () => {
          document.removeEventListener('keydown', handleEscape);
        };
      }
    }, [showEventModal]);

    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.title.trim() && formData.employee && formData.time && formData.bus && formData.location.trim() && formData.screenings.trim()) {
        handleSaveEvent(formData);
      }
    };

    if (!showEventModal) return null;

// HTML FORMAT 
    return (
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}
        onClick={handleCloseModal}
      >
        <div 
          style={{
            backgroundColor: 'var(--card)',
            color: 'var(--card-foreground)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            width: '90%',
            maxWidth: '500px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.6)',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--foreground)',
              margin: 0
            }}>
              {isEditing ? 'Edit Event' : 'Add New Event'}
            </h3>
            <button
              onClick={handleCloseModal}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: 'var(--muted-foreground)'
              }}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>
                Event Name *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: 'var(--input-background)',
                  color: 'var(--foreground)',
                  fontSize: 'var(--font-size)'
                }}
                placeholder="Enter event name"
                required
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>
                Employee *
              </label>
              <select
                value={formData.employee}
                onChange={(e) => handleInputChange('employee', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: 'var(--input-background)',
                  color: 'var(--foreground)',
                  fontSize: 'var(--font-size)'
                }}
                required
              >
                {employees.slice(1).map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>
                Time *
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => handleInputChange('time', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: 'var(--input-background)',
                  color: 'var(--foreground)',
                  fontSize: 'var(--font-size)'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>
                Bus *
              </label>
              <select
                value={formData.bus}
                onChange={(e) => handleInputChange('bus', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: 'var(--input-background)',
                  color: 'var(--foreground)',
                  fontSize: 'var(--font-size)'
                }}
                required
              >
                <option value="Bus A">Bus A</option>
                <option value="Bus B">Bus B</option>
                <option value="No Bus">No Bus</option>
              </select>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>
                City *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: 'var(--input-background)',
                  color: 'var(--foreground)',
                  fontSize: 'var(--font-size)'
                }}
                placeholder="Enter city"
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>
                Number of Screenings *
              </label>
              <input
                type="number"
                min="1"
                value={formData.screenings}
                onChange={(e) => handleInputChange('screenings', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: 'var(--input-background)',
                  color: 'var(--foreground)',
                  fontSize: 'var(--font-size)'
                }}
                placeholder="Enter number of screenings"
                required
              />
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end'
            }}>
              {isEditing && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDeleteEvent}
                    style={{ 
                      backgroundColor: 'var(--destructive)', 
                      color: 'var(--destructive-foreground)', 
                      borderColor: 'var(--destructive)',
                      fontWeight: '500'
                    }}
                >
                  Delete
                </Button>
              )}
              <Button type="button" variant="outline" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button type="submit">
                {isEditing ? 'Update Event' : 'Create Event'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div style={containerStyles}>
      {/* Header */}
      <header style={headerStyles}>
        <div style={flexBetweenStyles}>
          <div>
            <h1 style={titleStyles}>Black Heart Association</h1>
            <p style={subtitleStyles}>Calendar System - {isDarkMode ? 'Dark' : 'Light'} Mode</p>
          </div>
          <div style={flexCenterStyles}>
            <Users style={{ color: 'var(--muted-foreground)' }} />
            <Select value={selectedBus} onValueChange={setSelectedBus}>
              <SelectTrigger style={{ width: '16rem' }}>
                <SelectValue placeholder="Select bus" value={selectedBus} buses={buses} />
              </SelectTrigger>
              <SelectContent>
                {buses.map((bus) => (
                  <SelectItem key={bus.id} value={bus.id}>
                    <div style={flexCenterStyles}>
                      {bus.color && (
                        <div style={{
                          width: '0.75rem',
                          height: '0.75rem',
                          borderRadius: '50%',
                          backgroundColor: bus.color.includes('blue') ? '#3b82f6' :
                                          bus.color.includes('green') ? '#10b981' :
                                          bus.color.includes('gray') ? '#6b7280' : '#6b7280'
                        }} />
                      )}
                      {bus.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={toggleDarkMode}
              style={{ marginLeft: '1rem' }}
            >
              {isDarkMode ? <Sun /> : <Moon />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Calendar */}
      <main style={{ padding: '1.5rem' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          {/* Calendar Header */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ ...flexCenterStyles, marginBottom: '0.5rem' }}>
              <Button variant="outline" size="sm" onClick={prevMonth}>
                <ChevronLeft />
              </Button>
              <h2 style={{
                fontSize: '1.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)',
                margin: '0 1rem'
              }}>
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <Button variant="outline" size="sm" onClick={nextMonth}>
                <ChevronRight />
              </Button>
            </div>
          </div>

          {/* Today Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1.5rem' }}>
            <button
              onClick={goToToday}
              style={{
                padding: '0.25rem 0.75rem',
                border: '2px solid #000000',
                backgroundColor: 'transparent',
                color: '#000000',
                borderRadius: '4px',
                fontSize: '0.875rem',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#000000';
                e.target.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#000000';
              }}
            >
              Today
            </button>
          </div>

          {/* Legend */}
          {selectedBus === 'all' && (
            <div style={{
              marginBottom: '1.5rem',
              padding: '1rem',
              backgroundColor: 'var(--muted)',
              borderRadius: 'var(--radius-lg)'
            }}>
              <h3 style={{
                marginBottom: '0.75rem',
                fontSize: '1rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)'
              }}>Bus Color Legend</h3>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                {buses.slice(1).map((bus) => (
                  <div key={bus.id} style={flexCenterStyles}>
                    <div style={{
                      width: '0.75rem',
                      height: '0.75rem',
                      borderRadius: '50%',
                      backgroundColor: bus.color.includes('blue') ? '#3b82f6' :
                                      bus.color.includes('green') ? '#10b981' :
                                      bus.color.includes('gray') ? '#6b7280' : '#6b7280'
                    }} />
                    <span style={{
                      fontSize: '0.875rem',
                      color: 'var(--foreground)'
                    }}>{bus.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Calendar Grid */}
          <div style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
          }}>
            {/* Days of week header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              borderBottom: '1px solid var(--border)'
            }}>
              {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                <div key={day} style={{
                  padding: '1rem',
                  textAlign: 'center',
                  fontWeight: 'var(--font-weight-medium)',
                  backgroundColor: 'var(--muted)',
                  color: 'var(--muted-foreground)'
                }}>
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)'
            }}>
              {/* Empty cells for days before month starts */}
              {Array.from({ length: firstDayOfMonth }, (_, index) => (
                <div key={`empty-${index}`} style={{
                  height: '8rem',
                  borderRight: '1px solid var(--border)',
                  borderBottom: '1px solid var(--border)',
                  backgroundColor: 'var(--muted)'
                }} />
              ))}

              {/* Days of the month */}
              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const dateStr = formatDate(currentDate.getFullYear(), currentDate.getMonth(), day);
                const events = getEventsForDate(dateStr);
                const today = new Date();
                const isToday = today.getFullYear() === currentDate.getFullYear() && 
                               today.getMonth() === currentDate.getMonth() && 
                               today.getDate() === day;

                return (
                  <div
                    key={day}
                    style={{
                      height: '8rem',
                      borderRight: '1px solid var(--border)',
                      borderBottom: '1px solid var(--border)',
                      padding: '0.5rem',
                      backgroundColor: isToday ? 'var(--accent)' : 
                                     hoveredDay === day ? 'var(--accent)' : 'var(--card)',
                      transition: 'background-color 0.2s ease',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => handleDateClick(dateStr)}
                  >
                    <div style={{
                      fontSize: '0.875rem',
                      fontWeight: isToday ? 'bold' : 'var(--font-weight-medium)',
                      marginBottom: '0.5rem',
                      color: isToday ? 'var(--primary)' : 'var(--foreground)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '1.5rem',
                      height: '1.5rem',
                      borderRadius: '50%',
                      backgroundColor: isToday ? 'var(--primary)' : 'transparent',
                      color: isToday ? 'var(--primary-foreground)' : 'var(--foreground)'
                    }}>
                      {day}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      {events.slice(0, 3).map((event, eventIndex) => (
                        <div
                          key={eventIndex}
                          style={{
                            fontSize: '0.75rem',
                            padding: '0.25rem',
                            borderRadius: 'var(--radius-sm)',
                            color: 'white',
                            backgroundColor: event.bus === 'Bus A' ? '#3b82f6' :
                                          event.bus === 'Bus B' ? '#10b981' :
                                          event.bus === 'No Bus' ? '#6b7280' : '#6b7280',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            cursor: 'pointer'
                          }}
                          title={`${event.title} - ${event.time} - ${event.location} - ${event.screenings} screenings`}
                          onClick={(e) => handleEventClick(event, e)}
                        >
                          <div style={{ fontWeight: 'var(--font-weight-medium)' }}>{event.title}</div>
                          <div style={{ opacity: 0.9 }}>{event.time}</div>
                        </div>
                      ))}
                        {events.length > 3 && (
                          <Badge variant="secondary" style={{ fontSize: '0.75rem' }}>
                            +{events.length - 3} more
                          </Badge>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      
      {/* Event Modal */}
      <EventModal />
    </div>
  );
}

