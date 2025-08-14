import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/organizersdashboard.css';

function OrganizersDashboard() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [attendees, setAttendees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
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

  const fetchAttendees = (eventId) => {
    axios.get(`http://localhost:5000/events/${eventId}/attendees`, {
      withCredentials: true
    })
    .then(res => {
      setAttendees(res.data);
      setSelectedEvent(eventId);
    })
    .catch(err => {
      console.error('Error fetching attendees:', err);
    });
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      axios.delete(`http://localhost:5000/api/events/${eventId}`, {
        withCredentials: true
      })
      .then(() => {
        setEvents(events.filter(event => event.id !== eventId));
        alert('Event deleted successfully!');
      })
      .catch(err => {
        alert(err.response?.data?.error || 'Error deleting event');
      });
    }
  };

  return (
    <div className="organizers-dashboard-container">
      <h2>Organizers Dashboard</h2>
      
      {loading ? (
        <p>Loading events...</p>
      ) : (
        <>
          <h3>Manage Events</h3>
          <div className="events-management-list">
            {events.map(event => (
              <div className="event-management-card" key={event.id}>
                <div className="event-info">
                  <h4>{event.name}</h4>
                  <p><strong>Date:</strong> {event.date}</p>
                  <p><strong>Location:</strong> {event.location}</p>
                  <p><strong>Category:</strong> {event.category}</p>
                </div>
                <div className="event-actions">
                  <button 
                    className="view-attendees-btn"
                    onClick={() => fetchAttendees(event.id)}
                  >
                    View Attendees
                  </button>
                  <button 
                    className="delete-event-btn"
                    onClick={() => handleDeleteEvent(event.id)}
                  >
                    Delete Event
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedEvent && attendees.length > 0 && (
            <div className="attendees-section">
              <h3>Attendees</h3>
              <ul className="attendees-list">
                {attendees.map((attendee, index) => (
                  <li key={index}>{attendee}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default OrganizersDashboard;
