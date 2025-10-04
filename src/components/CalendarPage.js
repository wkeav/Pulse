import React, { useState } from 'react';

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

const Select = ({ children, value, onValueChange, ...props }) => {
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {children}
    </div>
  );
};

const SelectTrigger = ({ children, className = '', ...props }) => {
  const styles = {
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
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
    </div>
  );
};

const SelectValue = ({ placeholder, ...props }) => {
  return <span {...props}>{placeholder}</span>;
};

const SelectContent = ({ children, ...props }) => {
  const styles = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: 'var(--popover)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    zIndex: 50,
    marginTop: '0.25rem'
  };

  return (
    <div style={styles} {...props}>
      {children}
    </div>
  );
};

const SelectItem = ({ children, value, ...props }) => {
  const styles = {
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    fontSize: 'var(--font-size)',
    color: 'var(--foreground)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  return (
    <div style={styles} {...props}>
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
  { id: 'john', name: 'John Smith', color: 'bg-blue-500' },
  { id: 'sarah', name: 'Sarah Johnson', color: 'bg-green-500' },
  { id: 'mike', name: 'Mike Davis', color: 'bg-purple-500' },
  { id: 'emma', name: 'Emma Wilson', color: 'bg-orange-500' },
  { id: 'alex', name: 'Alex Brown', color: 'bg-red-500' },
  { id: 'lisa', name: 'Lisa Garcia', color: 'bg-pink-500' },
];

// Mock events/appointments
const mockEvents = [
  { date: '2025-01-15', employee: 'john', title: 'Team Meeting', time: '9:00 AM' },
  { date: '2025-01-15', employee: 'sarah', title: 'Client Call', time: '2:00 PM' },
  { date: '2025-01-16', employee: 'mike', title: 'Project Review', time: '10:00 AM' },
  { date: '2025-01-16', employee: 'emma', title: 'Training Session', time: '3:00 PM' },
  { date: '2025-01-17', employee: 'alex', title: 'Budget Planning', time: '11:00 AM' },
  { date: '2025-01-18', employee: 'lisa', title: 'Design Review', time: '1:00 PM' },
  { date: '2025-01-18', employee: 'john', title: 'Sprint Planning', time: '4:00 PM' },
  { date: '2025-01-20', employee: 'sarah', title: 'Stakeholder Meeting', time: '9:30 AM' },
  { date: '2025-01-21', employee: 'mike', title: 'Code Review', time: '2:30 PM' },
  { date: '2025-01-22', employee: 'emma', title: 'Workshop', time: '10:30 AM' },
  { date: '2025-01-23', employee: 'alex', title: 'Performance Review', time: '3:30 PM' },
  { date: '2025-01-24', employee: 'lisa', title: 'Client Presentation', time: '11:30 AM' },
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1)); // January 2025
  const [selectedEmployee, setSelectedEmployee] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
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
    return mockEvents.filter(event => {
      if (selectedEmployee === 'all') {
        return event.date === dateStr;
      }
      return event.date === dateStr && event.employee === selectedEmployee;
    });
  };

  const getEmployeeColor = (employeeId) => {
    const employee = employees.find(emp => emp.id === employeeId);
    return employee?.color || 'bg-gray-500';
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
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
    color: 'var(--foreground)'
  };

  const headerStyles = {
    padding: '1.5rem',
    borderBottom: '1px solid var(--border)',
    backgroundColor: 'var(--card)'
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

  return (
    <div style={containerStyles}>
      {/* Header */}
      <header style={headerStyles}>
        <div style={flexBetweenStyles}>
          <div>
            <h1 style={titleStyles}>TechCorp Solutions</h1>
            <p style={subtitleStyles}>Employee Calendar System</p>
          </div>
          <div style={flexCenterStyles}>
            <Users style={{ color: 'var(--muted-foreground)' }} />
            <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger style={{ width: '16rem' }}>
                <SelectValue placeholder="Select employee" />
              </SelectTrigger>
              <SelectContent>
                {employees.map((employee) => (
                  <SelectItem key={employee.id} value={employee.id}>
                    <div style={flexCenterStyles}>
                      {employee.color && (
                        <div style={{
                          width: '0.75rem',
                          height: '0.75rem',
                          borderRadius: '50%',
                          backgroundColor: employee.color.includes('blue') ? '#3b82f6' :
                                          employee.color.includes('green') ? '#10b981' :
                                          employee.color.includes('purple') ? '#8b5cf6' :
                                          employee.color.includes('orange') ? '#f59e0b' :
                                          employee.color.includes('red') ? '#ef4444' :
                                          employee.color.includes('pink') ? '#ec4899' : '#6b7280'
                        }} />
                      )}
                      {employee.name}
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
          <div style={{ ...flexBetweenStyles, marginBottom: '1.5rem' }}>
            <div style={flexCenterStyles}>
              <h2 style={{
                fontSize: '1.875rem',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)',
                margin: 0
              }}>
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
            </div>
            <div style={{ ...flexCenterStyles, gap: '0.5rem' }}>
              <Button variant="outline" size="sm" onClick={prevMonth}>
                <ChevronLeft />
              </Button>
              <Button variant="outline" size="sm" onClick={nextMonth}>
                <ChevronRight />
              </Button>
            </div>
          </div>

          {/* Legend */}
          {selectedEmployee === 'all' && (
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
              }}>Employee Color Legend</h3>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                {employees.slice(1).map((employee) => (
                  <div key={employee.id} style={flexCenterStyles}>
                    <div style={{
                      width: '0.75rem',
                      height: '0.75rem',
                      borderRadius: '50%',
                      backgroundColor: employee.color.includes('blue') ? '#3b82f6' :
                                      employee.color.includes('green') ? '#10b981' :
                                      employee.color.includes('purple') ? '#8b5cf6' :
                                      employee.color.includes('orange') ? '#f59e0b' :
                                      employee.color.includes('red') ? '#ef4444' :
                                      employee.color.includes('pink') ? '#ec4899' : '#6b7280'
                    }} />
                    <span style={{
                      fontSize: '0.875rem',
                      color: 'var(--foreground)'
                    }}>{employee.name}</span>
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
                  backgroundColor: 'rgba(236, 236, 240, 0.3)'
                }} />
              ))}

              {/* Days of the month */}
              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const dateStr = formatDate(currentDate.getFullYear(), currentDate.getMonth(), day);
                const events = getEventsForDate(dateStr);
                const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();

                return (
                  <div
                    key={day}
                    style={{
                      height: '8rem',
                      borderRight: '1px solid var(--border)',
                      borderBottom: '1px solid var(--border)',
                      padding: '0.5rem',
                      backgroundColor: isToday ? 'rgba(3, 2, 19, 0.05)' : 'var(--card)',
                      transition: 'background-color 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      if (!isToday) {
                        e.target.style.backgroundColor = 'var(--accent)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isToday) {
                        e.target.style.backgroundColor = 'var(--card)';
                      }
                    }}
                  >
                    <div style={{
                      fontSize: '0.875rem',
                      fontWeight: 'var(--font-weight-medium)',
                      marginBottom: '0.5rem',
                      color: isToday ? 'var(--primary)' : 'var(--foreground)'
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
                            backgroundColor: event.employee === 'john' ? '#3b82f6' :
                                          event.employee === 'sarah' ? '#10b981' :
                                          event.employee === 'mike' ? '#8b5cf6' :
                                          event.employee === 'emma' ? '#f59e0b' :
                                          event.employee === 'alex' ? '#ef4444' :
                                          event.employee === 'lisa' ? '#ec4899' : '#6b7280',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                          title={`${event.title} - ${event.time}`}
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
    </div>
  );
}