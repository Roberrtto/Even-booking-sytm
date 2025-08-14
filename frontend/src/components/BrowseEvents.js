import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/browseevents.css';

function BrowseEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [userRegistrations, setUserRegistrations] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    fetchEvents();
    fetchUserRegistrations();
  }, []);

  const fetchEvents = () => {
    axios.get('http://localhost:5000/api/events')
      .then(res => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching events:', err);
        setLoading(false);
      });
  };

  const fetchUserRegistrations = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      axios.get(`http://localhost:5000/api/users/${userData.id}/registrations`, {
        withCredentials: true
      })
      .then(res => {
        setUserRegistrations(res.data.map(reg => reg.event_id));
      })
      .catch(err => {
        console.error('Error fetching registrations:', err);
      });
    }
  };

  const handleRegister = (eventId) => {
    axios.post(`http://localhost:5000/events/${eventId}/register`, {}, {
      withCredentials: true
    })
    .then(() => {
      setUserRegistrations([...userRegistrations, eventId]);
      alert('Successfully registered for event!');
    })
    .catch(err => {
      alert(err.response?.data?.error || 'Error registering for event');
    });
  };

  const handleUnregister = (eventId) => {
    axios.post(`http://localhost:5000/events/${eventId}/unregister`, {}, {
      withCredentials: true
    })
    .then(() => {
      setUserRegistrations(userRegistrations.filter(id => id !== eventId));
      alert('Successfully unregistered from event!');
    })
    .catch(err => {
      alert(err.response?.data?.error || 'Error unregistering from event');
    });
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || event.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(events.map(event => event.category))];

  return (
    <div className="browse-events-container">
      <h2>Browse Events</h2>
      
      <div className="filters">
        <input
          type="text"
          placeholder="Search events..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="category-filter"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading events...</p>
      ) : filteredEvents.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className="events-list">
          {filteredEvents.map(event => (
            <div className="event-card" key={event.id}>
              <h3>{event.name}</h3>
              <p><strong>Category:</strong> {event.category}</p>
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Description:</strong> {event.description}</p>
              
              {user && (
                <div className="registration-actions">
                  {userRegistrations.includes(event.id) ? (
                    <button 
                      className="unregister-btn"
                      onClick={() => handleUnregister(event.id)}
                    >
                      Cancel Registration
                    </button>
                  ) : (
                    <button 
                      className="register-btn"
                      onClick={() => handleRegister(event.id)}
                    >
                      Register
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BrowseEvents;
