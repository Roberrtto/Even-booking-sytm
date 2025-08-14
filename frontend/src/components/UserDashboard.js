import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/userdashboard.css';

function UserDashboard() {
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      fetchRegisteredEvents(userData.id);
    }
  }, []);

  const fetchRegisteredEvents = (userId) => {
    axios.get(`http://localhost:5000/api/users/${userId}/registrations`, {
      withCredentials: true
    })
    .then(res => {
      setRegisteredEvents(res.data);
      setLoading(false);
    })
    .catch(err => {
      console.error('Error fetching registered events:', err);
      setLoading(false);
    });
  };

  const handleCancelRegistration = (eventId) => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      axios.post(`http://localhost:5000/events/${eventId}/unregister`, {}, {
        withCredentials: true
      })
      .then(() => {
        setRegisteredEvents(registeredEvents.filter(event => event.id !== eventId));
        alert('Registration cancelled successfully!');
      })
      .catch(err => {
        alert(err.response?.data?.error || 'Error cancelling registration');
      });
    }
  };

  return (
    <div className="user-dashboard-container">
      <h2>User Dashboard</h2>
      <p>Welcome, {user?.username}! Here are your registered events:</p>

      {loading ? (
        <p>Loading your events...</p>
      ) : registeredEvents.length === 0 ? (
        <p>You haven't registered for any events yet.</p>
      ) : (
        <div className="registered-events-list">
          {registeredEvents.map(event => (
            <div className="registered-event-card" key={event.id}>
              <h3>{event.name}</h3>
              <p><strong>Category:</strong> {event.category}</p>
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Description:</strong> {event.description}</p>
              <button 
                className="cancel-registration-btn"
                onClick={() => handleCancelRegistration(event.id)}
              >
                Cancel Registration
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
