import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/OrganizersDashboard.js';
import UserDashboard from './components/UserDashboard';
import EventForm from './components/EventForm';
import BrowseEvents from './components/BrowseEvents.js';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/create-event" element={<EventForm />} />
        <Route path="/browse-events" element={<BrowseEvents />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/register-event" element={<EventForm />} />  {/* New route for event registration */}

      </Routes>
    </Router>
  );
}

export default App;
