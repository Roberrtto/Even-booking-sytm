
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/eventform.css';

function EventForm() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    location: '',
    date: ''
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in and get their role
    axios.get('http://localhost:5000/api/check-auth', { withCredentials: true })
      .then(res => {
        setIsLoggedIn(res.data.isLoggedIn);
        setUserRole(res.data.role);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      alert('Please login first to create an event');
      return;
    }

    if (userRole !== 'admin') {
      alert('Only admin users can create events');
      return;
    }

    axios.post('http://localhost:5000/api/events', formData, { withCredentials: true })
      .then(res => {
        alert('Event created successfully!');
        setFormData({ name: '', description: '', category: '', location: '', date: '' });
      })
      .catch(err => {
        const errorMessage = err.response?.data?.error || 
                           err.response?.data?.message || 
                           'Error creating event. Please check your connection and try again.';
        alert(errorMessage);
      });
  };

  if (loading) {
    return (
      <div className="event-form-container">
        <h2>Create New Event</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="event-form-container">
        <h2>Create New Event</h2>
        <div className="auth-message">
          <p>Please <a href="/login">login</a> to create events.</p>
        </div>
      </div>
    );
  }

  if (userRole !== 'admin') {
    return (
      <div className="event-form-container">
        <h2>Create New Event</h2>
        <div className="auth-message">
          <p>Only admin users can create events. Please contact an administrator if you need access.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="event-form-container">
      <h2>Create New Event</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Event Name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
        />
        <textarea 
          name="description" 
          placeholder="Description" 
          value={formData.description} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="category" 
          placeholder="Category" 
          value={formData.category} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="location" 
          placeholder="Location" 
          value={formData.location} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="date" 
          name="date" 
          placeholder="Date" 
          value={formData.date} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}

export default EventForm;
